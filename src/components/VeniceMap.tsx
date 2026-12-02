import React, { useState, useEffect, useMemo, useRef } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { MapContainer, Marker, Polyline, ZoomControl, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import 'maplibre-gl/dist/maplibre-gl.css';
import { setWorkerUrl } from 'maplibre-gl';
// MapLibre resolves its worker relative to its own module, which breaks after Vite pre-bundling;
// let Vite bundle the worker (with its shared chunk) and hand MapLibre the resulting URL.
import maplibreWorkerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url';
import { maplibreGL } from '@maplibre/maplibre-gl-leaflet';

setWorkerUrl(maplibreWorkerUrl);
import { MapPin } from 'lucide-react';
import { Monument, CuratedTrail, MonumentCategory } from '../types';
import { MONUMENTS } from '../data/monuments';
import {
  ComputedWalkingLegResult,
  LatLngPoint,
  RouteStatus,
  WalkingStep,
  computeBearing,
  fetchMultiStopWalkingRoute,
  fetchSingleWalkingLeg,
  getDistanceKm,
  splitPolylineAtLocation,
} from '../utils/directions';

export interface ApproachRouteInfo {
  status: RouteStatus;
  distanceText: string;
  durationText: string;
  distanceMeters: number | null;
  durationMillis: number | null;
  directDistanceMeters?: number;
  steps: WalkingStep[];
  path: LatLngPoint[];
  isCalculating: boolean;
  errorReason?: string;
}

export interface ActiveLegInfo {
  status: RouteStatus;
  distanceText: string;
  durationText: string;
  distanceMeters: number | null;
  durationMillis: number | null;
  directDistanceMeters?: number;
  steps: WalkingStep[];
  path: LatLngPoint[];
  isCalculating: boolean;
  isReroutedFromUser?: boolean;
  errorReason?: string;
}

export interface RouteSummaryInfo {
  overallStatus: RouteStatus;
  totalDistanceMeters: number | null;
  totalDurationMillis: number | null;
  failedLegCount: number;
  isCalculating: boolean;
  errorReason?: string;
}

// Pin category color definitions:
// - Statues: Blue pins (#0284c7)
// - Reliefs: Orange pins (#ea580c)
// - Monuments: Red pins (#b91c1c)
export const getCategoryPinTheme = (category?: MonumentCategory | string) => {
  switch (category) {
    case 'Statues':
      return {
        bg: 'bg-[#0284c7]',
        border: 'border-[#0284c7]',
        hex: '#0284c7',
        text: 'text-white',
      };
    case 'Reliefs':
      return {
        bg: 'bg-[#ea580c]',
        border: 'border-[#ea580c]',
        hex: '#ea580c',
        text: 'text-white',
      };
    case 'Monuments':
    default:
      return {
        bg: 'bg-[#b91c1c]',
        border: 'border-[#b91c1c]',
        hex: '#b91c1c',
        text: 'text-white',
      };
  }
};

interface VeniceMapProps {
  monuments: Monument[];
  selectedMonument: Monument | null;
  onSelectMonument: (monument: Monument) => void;
  center: { lat: number; lng: number };
  zoom: number;
  activeRoute?: CuratedTrail | null;
  activeStopIndex?: number;
  navigationPhase?: 'approach' | 'leg' | 'at_stop' | 'single';
  singleNavTargetCoords?: { lat: number; lng: number } | null;
  userLocation?: { lat: number; lng: number } | null;
  userHeading?: number | null;
  isNavigationActive?: boolean;
  isFollowingUser?: boolean;
  navigationTarget?: { lat: number; lng: number } | null;
  approachFetchNonce?: number;
  legRerouteActive?: boolean;
  legRerouteNonce?: number;
  recenterNonce?: number;
  onUserPanAway?: () => void;
  onUserApproachInfoChange?: (info: ApproachRouteInfo | null) => void;
  onActiveLegInfoChange?: (info: ActiveLegInfo | null) => void;
  onRouteSummaryChange?: (summary: RouteSummaryInfo | null) => void;
  isVisible?: boolean;
}

// OpenFreeMap "Positron": muted OSM vector basemap (free, no API key) that keeps the full
// street / calli / footpath / bridge network visible but drops POIs and clutter,
// so our own pins and routes stand out. Override with VITE_BASEMAP_STYLE_URL.
const BASEMAP_STYLE_URL =
  ((import.meta as any).env?.VITE_BASEMAP_STYLE_URL as string | undefined) ||
  'https://tiles.openfreemap.org/styles/positron';
const BASEMAP_ATTRIBUTION =
  '<a href="https://openfreemap.org" target="_blank" rel="noopener noreferrer">OpenFreeMap</a> &copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a> contributors';

function VectorBasemap() {
  const map = useMap();
  useEffect(() => {
    const layer = maplibreGL({ style: BASEMAP_STYLE_URL, attribution: BASEMAP_ATTRIBUTION } as any);
    layer.addTo(map);
    return () => {
      layer.remove();
    };
  }, [map]);
  return null;
}

// Build a zero-size Leaflet divIcon whose content is anchored bottom-center on the coordinate
function buildHtmlIcon(content: React.ReactElement, anchor: 'bottom' | 'center' = 'bottom'): L.DivIcon {
  const translate = anchor === 'bottom' ? 'translate(-50%, -100%)' : 'translate(-50%, -50%)';
  return L.divIcon({
    className: '',
    iconSize: [0, 0],
    iconAnchor: [0, 0],
    html: renderToStaticMarkup(
      <div style={{ position: 'absolute', left: 0, top: 0, transform: translate, whiteSpace: 'nowrap' }}>
        {content}
      </div>
    ),
  });
}

// Controller to pan/zoom, follow the walker during navigation, and fit route bounds
function MapCameraController({
  center,
  zoom,
  fullRouteCoordinates,
  userLocation,
  isNavigationActive,
  isFollowingUser,
  recenterNonce,
  activeRouteId,
  isVisible = true,
  onUserPanAway,
}: {
  center: { lat: number; lng: number };
  zoom: number;
  fullRouteCoordinates: { lat: number; lng: number }[];
  userLocation?: { lat: number; lng: number } | null;
  isNavigationActive?: boolean;
  isFollowingUser?: boolean;
  recenterNonce?: number;
  activeRouteId?: string | null;
  isVisible?: boolean;
  onUserPanAway?: () => void;
}) {
  const map = useMap();
  const fittedRouteSignatureRef = useRef<string | null>(null);
  const prevCenterZoomRef = useRef<{ lat: number; lng: number; zoom: number } | null>(null);
  const lastRecenterNonceRef = useRef<number>(recenterNonce ?? 0);
  const onUserPanAwayRef = useRef(onUserPanAway);
  onUserPanAwayRef.current = onUserPanAway;

  // The modal is hidden with CSS while closed, so Leaflet must re-measure when it becomes visible
  useEffect(() => {
    if (!isVisible) return;
    const id = window.setTimeout(() => map.invalidateSize(), 50);
    return () => window.clearTimeout(id);
  }, [isVisible, map]);

  // Manual drag pauses follow mode until Re-center is pressed
  useEffect(() => {
    const handler = () => onUserPanAwayRef.current?.();
    map.on('dragstart', handler);
    return () => {
      map.off('dragstart', handler);
    };
  }, [map]);

  // 1. Follow camera: track GPS location while navigating
  useEffect(() => {
    if (!isNavigationActive || !isFollowingUser || !userLocation) return;

    const recenterTriggered = (recenterNonce ?? 0) !== lastRecenterNonceRef.current;
    lastRecenterNonceRef.current = recenterNonce ?? 0;

    const targetZoom = recenterTriggered ? 18 : Math.max(map.getZoom() || 18, 17);
    map.setView(userLocation, targetZoom, { animate: true });
  }, [map, isNavigationActive, isFollowingUser, userLocation, recenterNonce]);

  // 2. Initial route bounds fitting (when not locked to GPS follow mode)
  useEffect(() => {
    if (isNavigationActive && isFollowingUser && userLocation) return;

    const routeSignature = activeRouteId
      ? `${activeRouteId}:${fullRouteCoordinates.length}`
      : null;

    if (!routeSignature) {
      fittedRouteSignatureRef.current = null;
    }

    if (
      routeSignature &&
      fullRouteCoordinates.length >= 2 &&
      fittedRouteSignatureRef.current !== routeSignature
    ) {
      fittedRouteSignatureRef.current = routeSignature;
      const bounds = L.latLngBounds(fullRouteCoordinates.map((c) => [c.lat, c.lng] as [number, number]));
      if (userLocation) {
        bounds.extend([userLocation.lat, userLocation.lng]);
      }
      map.fitBounds(bounds, { paddingTopLeft: [60, 90], paddingBottomRight: [60, 200], maxZoom: 18 });
      return;
    }

    const prev = prevCenterZoomRef.current;
    const centerOrZoomChanged =
      !prev ||
      Math.abs(prev.lat - center.lat) > 0.00001 ||
      Math.abs(prev.lng - center.lng) > 0.00001 ||
      prev.zoom !== zoom;

    if (centerOrZoomChanged) {
      prevCenterZoomRef.current = { lat: center.lat, lng: center.lng, zoom };
      map.setView(center, zoom, { animate: true });
    }
  }, [
    map,
    center,
    zoom,
    fullRouteCoordinates,
    userLocation,
    activeRouteId,
    isNavigationActive,
    isFollowingUser,
  ]);

  return null;
}

// Multi-segment navigation route layer (only real pedestrian geometry is drawn):
// - Active approach / single-target ahead of user: EMERALD
// - Completed / behind-user segments: GREY
// - Active leg ahead of user: HIGHLIGHTED BLUE
// - Upcoming remaining legs: SOFT BLUE
type Stroke = { color: string; opacity: number; weight: number };
const GREY: Stroke[] = [
  { color: '#334155', opacity: 0.75, weight: 6 },
  { color: '#94a3b8', opacity: 0.9, weight: 4 },
];
const UPCOMING: Stroke[] = [
  { color: '#0f172a', opacity: 0.65, weight: 6 },
  { color: '#38bdf8', opacity: 0.7, weight: 3.5 },
];
const ACTIVE_LEG: Stroke[] = [
  { color: '#082f49', opacity: 0.95, weight: 8 },
  { color: '#0284c7', opacity: 1, weight: 5 },
  { color: '#7dd3fc', opacity: 0.85, weight: 2 },
];
const APPROACH: Stroke[] = [
  { color: '#064e3b', opacity: 0.92, weight: 8 },
  { color: '#10b981', opacity: 1, weight: 5 },
  { color: '#6ee7b7', opacity: 0.85, weight: 2 },
];

function StyledPath({ path, strokes, keyPrefix }: { path: LatLngPoint[]; strokes: Stroke[]; keyPrefix: string }) {
  if (path.length < 2) return null;
  const positions = path.map((p) => [p.lat, p.lng] as [number, number]);
  return (
    <>
      {strokes.map((s, i) => (
        <Polyline
          key={`${keyPrefix}-${i}`}
          positions={positions}
          pathOptions={{ color: s.color, opacity: s.opacity, weight: s.weight, lineCap: 'round', lineJoin: 'round' }}
          interactive={false}
        />
      ))}
    </>
  );
}

function NavigationRoutePolyline({
  completedApproachPath,
  activeApproachPath,
  traveledLegPaths,
  activeLegAheadPath,
  upcomingLegPaths,
}: {
  completedApproachPath: LatLngPoint[];
  activeApproachPath: LatLngPoint[];
  traveledLegPaths: LatLngPoint[][];
  activeLegAheadPath: LatLngPoint[];
  upcomingLegPaths: LatLngPoint[][];
}) {
  // Render order = stacking order (later paths draw on top)
  return (
    <>
      <StyledPath path={completedApproachPath} strokes={GREY} keyPrefix="approach-done" />
      {traveledLegPaths.map((seg, i) => (
        <StyledPath key={`t${i}`} path={seg} strokes={GREY} keyPrefix={`traveled-${i}`} />
      ))}
      {upcomingLegPaths.map((seg, i) => (
        <StyledPath key={`u${i}`} path={seg} strokes={UPCOMING} keyPrefix={`upcoming-${i}`} />
      ))}
      <StyledPath path={activeLegAheadPath} strokes={ACTIVE_LEG} keyPrefix="active-leg" />
      <StyledPath path={activeApproachPath} strokes={APPROACH} keyPrefix="approach" />
    </>
  );
}

function UserLocationMarker({ position, heading }: { position: LatLngPoint; heading: number | null }) {
  // Quantize heading so the icon is not rebuilt for sub-degree compass jitter
  const roundedHeading = heading === null ? null : Math.round(heading / 5) * 5;
  const icon = useMemo(
    () =>
      buildHtmlIcon(
        <div className="relative flex items-center justify-center">
          {roundedHeading !== null && (
            <div
              className="absolute w-14 h-14 pointer-events-none"
              style={{ transform: `rotate(${roundedHeading}deg)` }}
            >
              <div
                className="w-full h-full rounded-full"
                style={{
                  background:
                    'conic-gradient(from -32deg at 50% 50%, rgba(16,185,129,0.55) 0deg, rgba(16,185,129,0.18) 64deg, transparent 65deg)',
                }}
              />
              <div className="absolute top-0.5 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[5px] border-l-transparent border-r-[5px] border-r-transparent border-b-[8px] border-b-[#10b981]" />
            </div>
          )}
          <div className="relative flex items-center justify-center">
            <div className="absolute w-8 h-8 rounded-full bg-[#10b981]/30 animate-ping" />
            <div className="w-5 h-5 rounded-full bg-[#0284c7] border-2 border-white shadow-lg flex items-center justify-center z-10">
              <div className="w-2 h-2 rounded-full bg-white" />
            </div>
          </div>
        </div>,
        'center'
      ),
    [roundedHeading]
  );
  return (
    <Marker
      position={[position.lat, position.lng]}
      icon={icon}
      zIndexOffset={5500}
      interactive={false}
      keyboard={false}
      title="Your GPS Location"
    />
  );
}

function MonumentMarker({
  monument,
  isSelected,
  stopNumber,
  isRouteStop,
  isAlreadyVisited,
  isNextStop,
  isCurrentStop,
  onClick,
}: {
  monument: Monument;
  isSelected: boolean;
  stopNumber: number;
  isRouteStop: boolean;
  isAlreadyVisited: boolean;
  isNextStop: boolean;
  isCurrentStop: boolean;
  onClick: () => void;
}) {
  const categoryTheme = getCategoryPinTheme(monument.category);
  const diamondColorClass = isCurrentStop
    ? 'bg-[#10b981] border border-[#059669]'
    : isAlreadyVisited
    ? 'bg-black border border-black'
    : `${categoryTheme.bg} border ${categoryTheme.border}`;

  const icon = useMemo(
    () =>
      buildHtmlIcon(
        <div
          className={`relative flex items-center justify-center cursor-pointer transition-transform duration-200 ${
            isSelected ? 'scale-120' : 'hover:scale-110'
          }`}
        >
          {isRouteStop && !isAlreadyVisited ? (
            <div className="relative flex flex-col items-center">
              <div
                className={`px-2.5 py-1 rounded-full text-xs font-bold flex items-center gap-1.5 shadow-md border border-white text-white ${
                  categoryTheme.bg
                } ${isSelected ? 'ring-2 ring-white shadow-xl scale-105' : ''} ${
                  isNextStop ? 'ring-2 ring-[#38bdf8] shadow-lg' : ''
                }`}
              >
                <span className="w-4 h-4 rounded-full bg-white/25 flex items-center justify-center text-[10px] font-black shrink-0">
                  {stopNumber}
                </span>
                <span className="max-w-[130px] truncate text-[11px] font-bold">{monument.title}</span>
                {isNextStop && (
                  <span className="bg-white/20 text-white text-[9px] uppercase tracking-wider font-extrabold px-1.5 py-0.5 rounded-full border border-white/40 shadow-xs">
                    NEXT
                  </span>
                )}
              </div>
              <div className={`w-2.5 h-2.5 rotate-45 -mt-1 shadow-xs ${diamondColorClass}`}></div>
            </div>
          ) : (
            <div className="relative flex flex-col items-center">
              <div
                className={`px-2 py-0.5 rounded-full text-[11px] font-bold flex items-center gap-1 shadow-md border border-white/60 ${
                  isSelected
                    ? `${categoryTheme.bg} text-white ring-2 ring-white scale-110`
                    : isAlreadyVisited
                    ? 'bg-black text-white/90 border-white/40 opacity-80'
                    : `${categoryTheme.bg} text-white`
                }`}
              >
                <MapPin className="w-3 h-3 fill-current shrink-0" />
                <span className="hidden sm:inline-block max-w-[110px] truncate text-[10px]">
                  {monument.title}
                </span>
              </div>
              <div className={`w-1.5 h-1.5 rotate-45 -mt-0.5 shadow-2xs ${diamondColorClass}`}></div>
            </div>
          )}
        </div>
      ),
    [
      monument.title,
      categoryTheme.bg,
      diamondColorClass,
      isSelected,
      isRouteStop,
      isAlreadyVisited,
      isNextStop,
      stopNumber,
    ]
  );

  const onClickRef = useRef(onClick);
  onClickRef.current = onClick;
  const eventHandlers = useMemo(() => ({ click: () => onClickRef.current() }), []);

  const zIndexOffset = isNextStop
    ? 3500
    : isCurrentStop
    ? 3000
    : isRouteStop && !isAlreadyVisited
    ? 2500
    : isSelected
    ? 2000
    : 1000;

  return (
    <Marker
      position={[monument.coordinates.lat, monument.coordinates.lng]}
      icon={icon}
      zIndexOffset={zIndexOffset}
      title={monument.title}
      eventHandlers={eventHandlers}
    />
  );
}

export const VeniceMap: React.FC<VeniceMapProps> = ({
  monuments,
  selectedMonument,
  onSelectMonument,
  center,
  zoom,
  activeRoute,
  activeStopIndex = 0,
  navigationPhase = 'approach',
  singleNavTargetCoords = null,
  userLocation,
  userHeading = null,
  isNavigationActive = false,
  isFollowingUser = false,
  navigationTarget = null,
  approachFetchNonce = 0,
  legRerouteActive = false,
  legRerouteNonce = 0,
  recenterNonce = 0,
  onUserPanAway,
  onUserApproachInfoChange,
  onActiveLegInfoChange,
  onRouteSummaryChange,
  isVisible = true,
}) => {
  const [activeMarkerId, setActiveMarkerId] = useState<string | null>(selectedMonument?.id || null);
  const [routeLegResults, setRouteLegResults] = useState<ComputedWalkingLegResult[]>([]);
  const [isCalculatingRoute, setIsCalculatingRoute] = useState(false);
  const [userApproachPath, setUserApproachPath] = useState<{ lat: number; lng: number }[] | null>(null);
  const [liveLegOverrideResult, setLiveLegOverrideResult] = useState<ComputedWalkingLegResult | null>(null);
  const [isReroutingLeg, setIsReroutingLeg] = useState(false);

  const lastApproachFetchRef = useRef<{
    targetKey: string;
    nonce: number;
  } | null>(null);
  const lastLegRerouteRef = useRef<{
    stopIdx: number;
    dest: { lat: number; lng: number };
    nonce: number;
  } | null>(null);

  const onUserApproachInfoChangeRef = useRef(onUserApproachInfoChange);
  onUserApproachInfoChangeRef.current = onUserApproachInfoChange;
  const onActiveLegInfoChangeRef = useRef(onActiveLegInfoChange);
  onActiveLegInfoChangeRef.current = onActiveLegInfoChange;
  const onRouteSummaryChangeRef = useRef(onRouteSummaryChange);
  onRouteSummaryChangeRef.current = onRouteSummaryChange;

  useEffect(() => {
    if (selectedMonument) {
      setActiveMarkerId(selectedMonument.id);
    }
  }, [selectedMonument]);

  // Ordered stop numbers and indices for the active route
  const routeStopsMap = useMemo(() => {
    const stopsRecord: Record<string, { order: number; index: number }> = {};
    if (!activeRoute) return stopsRecord;
    activeRoute.stops.forEach((stop, index) => {
      stopsRecord[stop.monumentId] = { order: index + 1, index };
    });
    return stopsRecord;
  }, [activeRoute]);

  // When a route is active only its stops are drawn, whatever the caller passes in
  const visibleMonuments = useMemo(
    () => (activeRoute ? monuments.filter((m) => routeStopsMap[m.id] !== undefined) : monuments),
    [activeRoute, monuments, routeStopsMap]
  );

  // Ordered stop coordinates (depends only on activeRoute so pin filter changes never re-trigger routing)
  const stopCoordinates = useMemo(() => {
    if (!activeRoute || activeRoute.stops.length === 0) return [];
    return activeRoute.stops
      .map((stop) => {
        const m = MONUMENTS.find((item) => item.id === stop.monumentId);
        return m ? { lat: m.coordinates.lat, lng: m.coordinates.lng } : null;
      })
      .filter(Boolean) as { lat: number; lng: number }[];
  }, [activeRoute]);

  // 1. Fetch the multi-stop pedestrian route for the trail
  useEffect(() => {
    if (!activeRoute || stopCoordinates.length < 2) {
      setRouteLegResults([]);
      setIsCalculatingRoute(false);
      onRouteSummaryChangeRef.current?.(null);
      return;
    }

    let isCancelled = false;
    setRouteLegResults([]);
    setIsCalculatingRoute(true);
    onRouteSummaryChangeRef.current?.({
      overallStatus: 'OK',
      totalDistanceMeters: null,
      totalDurationMillis: null,
      failedLegCount: 0,
      isCalculating: true,
    });

    fetchMultiStopWalkingRoute(stopCoordinates).then((multiResult) => {
      if (isCancelled) return;
      setRouteLegResults(multiResult.legs);
      setIsCalculatingRoute(false);
      onRouteSummaryChangeRef.current?.({
        overallStatus: multiResult.overallStatus,
        totalDistanceMeters: multiResult.totalDistanceMeters,
        totalDurationMillis: multiResult.totalDurationMillis,
        failedLegCount: multiResult.failedLegCount,
        isCalculating: false,
        errorReason: multiResult.errorReason,
      });
    });

    return () => {
      isCancelled = true;
    };
  }, [activeRoute, stopCoordinates]);

  // 2. Live off-route recalculation for the inter-stop 'leg' phase
  useEffect(() => {
    if (
      !activeRoute ||
      navigationPhase !== 'leg' ||
      !legRerouteActive ||
      !userLocation ||
      activeStopIndex >= stopCoordinates.length - 1
    ) {
      setLiveLegOverrideResult(null);
      setIsReroutingLeg(false);
      lastLegRerouteRef.current = null;
      return;
    }

    const targetStop = stopCoordinates[activeStopIndex + 1];
    if (!targetStop) return;

    const prev = lastLegRerouteRef.current;
    const forceRequested = prev?.nonce !== legRerouteNonce;
    if (
      !forceRequested &&
      prev &&
      prev.stopIdx === activeStopIndex &&
      getDistanceKm(prev.dest, targetStop) < 0.005
    ) {
      return;
    }

    let isCancelled = false;
    setIsReroutingLeg(true);

    fetchSingleWalkingLeg(userLocation, targetStop, { bypassCache: forceRequested }).then((result) => {
      if (isCancelled) return;
      lastLegRerouteRef.current = {
        stopIdx: activeStopIndex,
        dest: targetStop,
        nonce: legRerouteNonce,
      };
      setLiveLegOverrideResult(result);
      setIsReroutingLeg(false);
    });

    return () => {
      isCancelled = true;
    };
  }, [
    activeRoute,
    navigationPhase,
    legRerouteActive,
    legRerouteNonce,
    userLocation,
    activeStopIndex,
    stopCoordinates,
  ]);

  // 3. Report active inter-stop leg info (prefer live rerouted leg if user deviated off-route)
  useEffect(() => {
    if (!activeRoute || routeLegResults.length === 0) {
      onActiveLegInfoChangeRef.current?.(null);
      return;
    }

    if (legRerouteActive && liveLegOverrideResult) {
      onActiveLegInfoChangeRef.current?.({
        status: liveLegOverrideResult.status,
        distanceText: liveLegOverrideResult.distanceText,
        durationText: liveLegOverrideResult.durationText,
        distanceMeters: liveLegOverrideResult.distanceMeters,
        durationMillis: liveLegOverrideResult.durationMillis,
        directDistanceMeters: liveLegOverrideResult.directDistanceMeters,
        steps: liveLegOverrideResult.steps,
        path: liveLegOverrideResult.path,
        isCalculating: isReroutingLeg,
        isReroutedFromUser: true,
        errorReason: liveLegOverrideResult.errorReason,
      });
      return;
    }

    const leg = routeLegResults[activeStopIndex];
    if (leg) {
      onActiveLegInfoChangeRef.current?.({
        status: leg.status,
        distanceText: leg.distanceText,
        durationText: leg.durationText,
        distanceMeters: leg.distanceMeters,
        durationMillis: leg.durationMillis,
        directDistanceMeters: leg.directDistanceMeters,
        steps: leg.steps,
        path: leg.path,
        isCalculating: isCalculatingRoute || isReroutingLeg,
        errorReason: leg.errorReason,
      });
    } else {
      onActiveLegInfoChangeRef.current?.(null);
    }
  }, [
    activeRoute,
    routeLegResults,
    activeStopIndex,
    isCalculatingRoute,
    isReroutingLeg,
    legRerouteActive,
    liveLegOverrideResult,
  ]);

  // Target destination for approach (Stop 1) or single-artwork navigation
  const approachOrSingleTarget = useMemo(() => {
    if (activeRoute && stopCoordinates.length > 0) {
      return stopCoordinates[0];
    }
    if (!activeRoute && singleNavTargetCoords) {
      return singleNavTargetCoords;
    }
    return null;
  }, [activeRoute, stopCoordinates, singleNavTargetCoords]);

  const approachTargetKey = useMemo(() => {
    if (activeRoute && stopCoordinates.length > 0) {
      return `route:${activeRoute.id}:${stopCoordinates[0].lat.toFixed(5)},${stopCoordinates[0].lng.toFixed(5)}`;
    }
    if (!activeRoute && singleNavTargetCoords) {
      return `single:${singleNavTargetCoords.lat.toFixed(5)},${singleNavTargetCoords.lng.toFixed(5)}`;
    }
    return 'none';
  }, [activeRoute, stopCoordinates, singleNavTargetCoords]);

  // Clear stale green approach path only when target destination changes or GPS tracking stops
  useEffect(() => {
    if (!userLocation || !approachOrSingleTarget || approachTargetKey === 'none') {
      setUserApproachPath(null);
      lastApproachFetchRef.current = null;
      onUserApproachInfoChangeRef.current?.(null);
      return;
    }
    if (
      lastApproachFetchRef.current &&
      lastApproachFetchRef.current.targetKey !== approachTargetKey
    ) {
      setUserApproachPath(null);
      lastApproachFetchRef.current = null;
    }
  }, [userLocation, approachOrSingleTarget, approachTargetKey]);

  // 4. Fetch the green walking route from the user's GPS location to Stop 1 or the single target.
  // Kept anchored to the start point during the walk so the traveled part turns grey;
  // re-fetches only when approachFetchNonce increments (Walk from My Location / Retry / off-route).
  useEffect(() => {
    if (!userLocation || !approachOrSingleTarget) return;
    if (navigationPhase !== 'approach' && navigationPhase !== 'single') return;

    const prev = lastApproachFetchRef.current;
    const forceRequested = !prev || prev.nonce !== approachFetchNonce || prev.targetKey !== approachTargetKey;
    if (!forceRequested) {
      return;
    }

    let isCancelled = false;

    onUserApproachInfoChangeRef.current?.({
      status: 'OK',
      distanceText: 'Calculating...',
      durationText: '...',
      distanceMeters: null,
      durationMillis: null,
      steps: [],
      path: [],
      isCalculating: true,
    });

    fetchSingleWalkingLeg(userLocation, approachOrSingleTarget, {
      bypassCache: prev !== null && prev.nonce !== approachFetchNonce,
    }).then((result) => {
      if (isCancelled) return;
      lastApproachFetchRef.current = {
        targetKey: approachTargetKey,
        nonce: approachFetchNonce,
      };
      // Only render a polyline when real pedestrian geometry came back
      setUserApproachPath(result.status === 'OK' && result.path.length >= 2 ? result.path : null);
      onUserApproachInfoChangeRef.current?.({
        status: result.status,
        distanceText: result.distanceText,
        durationText: result.durationText,
        distanceMeters: result.distanceMeters,
        durationMillis: result.durationMillis,
        directDistanceMeters: result.directDistanceMeters,
        steps: result.steps,
        path: result.path,
        isCalculating: false,
        errorReason: result.errorReason,
      });
    });

    return () => {
      isCancelled = true;
    };
  }, [userLocation, approachOrSingleTarget, approachTargetKey, navigationPhase, approachFetchNonce]);

  // Whether the green approach / single-target segment has been completed
  const isApproachCompleted = Boolean(
    userApproachPath &&
      userApproachPath.length >= 2 &&
      ((Boolean(activeRoute) &&
        (activeStopIndex > 0 || navigationPhase === 'leg' || navigationPhase === 'at_stop')) ||
        (!activeRoute && navigationPhase === 'at_stop'))
  );

  // Segment computed pedestrian legs and split active paths behind userLocation
  const {
    completedApproachPath,
    activeApproachPath,
    traveledLegPaths,
    activeLegAheadPath,
    upcomingLegPaths,
    fullRouteCoordinates,
  } = useMemo(() => {
    let compApproach: LatLngPoint[] = [];
    let actApproach: LatLngPoint[] = [];

    if (userApproachPath && userApproachPath.length >= 2) {
      if (isApproachCompleted) {
        compApproach = userApproachPath;
      } else if (userLocation) {
        const split = splitPolylineAtLocation(userApproachPath, userLocation);
        compApproach = split.behindPath;
        actApproach = split.aheadPath;
      } else {
        actApproach = userApproachPath;
      }
    }

    const validLegPaths = routeLegResults.map((r) =>
      r.status === 'OK' && r.path.length >= 2 ? r.path : []
    );

    if (validLegPaths.length === 0) {
      const singlePts =
        userApproachPath && userApproachPath.length >= 2 ? userApproachPath : stopCoordinates;
      return {
        completedApproachPath: compApproach,
        activeApproachPath: actApproach,
        traveledLegPaths: [] as LatLngPoint[][],
        activeLegAheadPath: [] as LatLngPoint[],
        upcomingLegPaths: [] as LatLngPoint[][],
        fullRouteCoordinates: singlePts,
      };
    }

    const currStopIdx = Math.min(Math.max(0, activeStopIndex), validLegPaths.length);

    const traveledLegs: LatLngPoint[][] = [];
    for (let i = 0; i < currStopIdx; i++) {
      if (validLegPaths[i].length >= 2) {
        traveledLegs.push(validLegPaths[i]);
      }
    }

    // Active leg: live rerouted path from GPS if active and valid, else the planned leg
    let rawActiveLeg: LatLngPoint[] = [];
    if (
      legRerouteActive &&
      liveLegOverrideResult?.status === 'OK' &&
      liveLegOverrideResult.path.length >= 2
    ) {
      rawActiveLeg = liveLegOverrideResult.path;
    } else if (currStopIdx < validLegPaths.length) {
      rawActiveLeg = validLegPaths[currStopIdx];
    }

    // Split active leg behind userLocation during live 'leg' navigation so walked parts turn grey
    let activeLegAhead: LatLngPoint[] = rawActiveLeg;
    if (navigationPhase === 'leg' && userLocation && rawActiveLeg.length >= 2) {
      const splitLeg = splitPolylineAtLocation(rawActiveLeg, userLocation);
      if (splitLeg.behindPath.length >= 2) {
        traveledLegs.push(splitLeg.behindPath);
      }
      activeLegAhead = splitLeg.aheadPath;
    }

    const upcomingLegs: LatLngPoint[][] = [];
    for (let i = currStopIdx + 1; i < validLegPaths.length; i++) {
      if (validLegPaths[i].length >= 2) {
        upcomingLegs.push(validLegPaths[i]);
      }
    }

    const full = validLegPaths.flat();

    return {
      completedApproachPath: compApproach,
      activeApproachPath: actApproach,
      traveledLegPaths: traveledLegs,
      activeLegAheadPath: activeLegAhead,
      upcomingLegPaths: upcomingLegs,
      fullRouteCoordinates: full.length >= 2 ? full : stopCoordinates,
    };
  }, [
    routeLegResults,
    activeStopIndex,
    stopCoordinates,
    userApproachPath,
    isApproachCompleted,
    userLocation,
    navigationPhase,
    legRerouteActive,
    liveLegOverrideResult,
  ]);

  const effectivePuckHeading = useMemo(() => {
    if (userHeading !== null && userHeading !== undefined && Number.isFinite(userHeading)) {
      return userHeading;
    }
    if (userLocation && navigationTarget) {
      return computeBearing(userLocation, navigationTarget);
    }
    return null;
  }, [userHeading, userLocation, navigationTarget]);

  return (
    // `isolate` keeps Leaflet's high pane z-indexes from escaping above the modal's overlay UI
    <div className="w-full h-full relative isolate">
      <MapContainer
        center={[center.lat, center.lng]}
        zoom={zoom}
        maxZoom={20}
        zoomControl={false}
        attributionControl
        className="w-full h-full"
        style={{ width: '100%', height: '100%', background: '#f2f3f0' }}
      >
        <VectorBasemap />
        <ZoomControl position="topright" />

        <MapCameraController
          center={center}
          zoom={zoom}
          fullRouteCoordinates={fullRouteCoordinates}
          userLocation={userLocation}
          isNavigationActive={isNavigationActive}
          isFollowingUser={isFollowingUser}
          recenterNonce={recenterNonce}
          activeRouteId={activeRoute?.id || null}
          isVisible={isVisible}
          onUserPanAway={onUserPanAway}
        />

        <NavigationRoutePolyline
          completedApproachPath={completedApproachPath}
          activeApproachPath={activeApproachPath}
          traveledLegPaths={traveledLegPaths}
          activeLegAheadPath={activeLegAheadPath}
          upcomingLegPaths={upcomingLegPaths}
        />

        {userLocation && <UserLocationMarker position={userLocation} heading={effectivePuckHeading} />}

        {visibleMonuments.map((m) => {
          const stopInfo = routeStopsMap[m.id];
          const isRouteStop = stopInfo !== undefined;
          const stopIndex = stopInfo?.index ?? -1;
          return (
            <MonumentMarker
              key={m.id}
              monument={m}
              isSelected={activeMarkerId === m.id}
              stopNumber={stopInfo?.order ?? 0}
              isRouteStop={isRouteStop}
              isAlreadyVisited={isRouteStop && stopIndex < activeStopIndex}
              isNextStop={isRouteStop && stopIndex === activeStopIndex + 1}
              isCurrentStop={isRouteStop && stopIndex === activeStopIndex}
              onClick={() => {
                setActiveMarkerId(m.id);
                onSelectMonument(m);
              }}
            />
          );
        })}
      </MapContainer>

      {/* Calculating Pedestrian Route Indicator */}
      {(isCalculatingRoute || isReroutingLeg) && (
        <div className="absolute top-3 left-1/2 -translate-x-1/2 z-[1000] bg-[#0f172a]/90 backdrop-blur-md text-white text-xs font-semibold px-3 py-1.5 rounded-full shadow-lg border border-white/20 flex items-center gap-2 pointer-events-none">
          <div className="w-2 h-2 rounded-full bg-[#38bdf8] animate-ping"></div>
          <span>
            {isReroutingLeg
              ? 'Recalculating pedestrian walking route...'
              : 'Calculating Venice pedestrian street route...'}
          </span>
        </div>
      )}
    </div>
  );
};
