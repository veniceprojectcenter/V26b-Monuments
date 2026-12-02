// Pedestrian routing for Venice calli and bridges, backed by OSRM over OpenStreetMap data.
// Default server: the FOSSGIS public "routed-foot" instance (https://routing.openstreetmap.de).
// Override with VITE_OSRM_URL (base URL without the trailing /route/v1/... part) for a self-hosted OSRM.

export type RouteStatus = 'OK' | 'UNAVAILABLE' | 'QUOTA_EXCEEDED';

export interface LatLngPoint {
  lat: number;
  lng: number;
}

export interface WalkingStep {
  instruction: string;
  maneuver: string;
  distanceMeters: number;
  durationMillis: number;
  distanceText: string;
  durationText: string;
  path: LatLngPoint[];
  startLocation: LatLngPoint | null;
  endLocation: LatLngPoint | null;
}

export interface WalkingLeg {
  fromIndex: number;
  toIndex: number;
  path: LatLngPoint[];
  steps: WalkingStep[];
  distanceText?: string;
  durationText?: string;
  distanceMeters?: number;
}

export interface ComputedWalkingLegResult {
  status: RouteStatus;
  path: LatLngPoint[];
  steps: WalkingStep[];
  distanceText: string;
  durationText: string;
  distanceMeters: number | null;
  durationMillis: number | null;
  directDistanceMeters: number;
  errorReason?: string;
}

export interface MultiStopRouteResult {
  legs: ComputedWalkingLegResult[];
  overallStatus: RouteStatus;
  totalDistanceMeters: number | null;
  totalDurationMillis: number | null;
  failedLegCount: number;
  errorReason?: string;
}

export interface RemainingRouteMetrics {
  remainingDistanceMeters: number;
  remainingDurationMillis: number;
  remainingDistanceText: string;
  remainingDurationText: string;
  liveStepIndex: number;
  currentStepRemainingMeters: number | null;
  currentStepRemainingText: string | null;
  distanceFromRouteMeters: number;
}

const OSRM_BASE_URL = (
  ((import.meta as any).env?.VITE_OSRM_URL as string | undefined) ||
  'https://routing.openstreetmap.de/routed-foot'
).replace(/\/+$/, '');
const OSRM_PROFILE = 'foot';
// Keep multi-stop requests small enough for public OSRM instances
const MAX_STOPS_PER_REQUEST = 25;

// Session cache of computed walking legs keyed by exact 5-decimal origin->destination
const SESSION_CACHE_PREFIX = 'pv_walk_leg_osrm_v1:';
const pairLegCache: Record<string, ComputedWalkingLegResult> = {};
// In-flight deduplication map to avoid duplicate requests for the same pair
const inFlightRequests: Record<string, Promise<ComputedWalkingLegResult>> = {};

function toPairKey(origin: LatLngPoint, destination: LatLngPoint): string {
  return `${origin.lat.toFixed(5)},${origin.lng.toFixed(5)}->${destination.lat.toFixed(5)},${destination.lng.toFixed(5)}`;
}

function getCachedLeg(key: string): ComputedWalkingLegResult | null {
  if (pairLegCache[key]?.status === 'OK') {
    return pairLegCache[key];
  }
  try {
    if (typeof window !== 'undefined' && window.sessionStorage) {
      const raw = window.sessionStorage.getItem(SESSION_CACHE_PREFIX + key);
      if (raw) {
        const parsed = JSON.parse(raw) as ComputedWalkingLegResult;
        if (parsed?.status === 'OK' && Array.isArray(parsed.path) && parsed.path.length >= 2) {
          pairLegCache[key] = parsed;
          return parsed;
        }
      }
    }
  } catch {
    // Ignore storage unavailable / private mode errors
  }
  return null;
}

function setCachedLeg(key: string, value: ComputedWalkingLegResult): void {
  if (value.status !== 'OK' || value.path.length < 2) return;
  pairLegCache[key] = value;
  try {
    if (typeof window !== 'undefined' && window.sessionStorage) {
      window.sessionStorage.setItem(SESSION_CACHE_PREFIX + key, JSON.stringify(value));
    }
  } catch {
    // Ignore storage quota exceeded
  }
}

export function formatDistance(distanceMeters: number): string {
  if (!Number.isFinite(distanceMeters) || distanceMeters < 0) return '0 m';
  if (distanceMeters < 1000) {
    return `${Math.round(distanceMeters)} m`;
  }
  return `${(distanceMeters / 1000).toFixed(2)} km`;
}

export function formatWalkingDuration(durationMillis: number): string {
  if (!Number.isFinite(durationMillis) || durationMillis <= 0) return '< 1 min';
  const mins = Math.max(1, Math.round(durationMillis / 60000));
  if (mins >= 60) {
    const hrs = Math.floor(mins / 60);
    const remMins = mins % 60;
    return remMins > 0 ? `${hrs} hr ${remMins} min` : `${hrs} hr`;
  }
  return `${mins} min`;
}

/**
 * Compute initial geographic bearing (0-360 clockwise from true North) between two points.
 */
export function computeBearing(from: LatLngPoint, to: LatLngPoint): number {
  const lat1 = (from.lat * Math.PI) / 180;
  const lat2 = (to.lat * Math.PI) / 180;
  const dLng = ((to.lng - from.lng) * Math.PI) / 180;
  const y = Math.sin(dLng) * Math.cos(lat2);
  const x =
    Math.cos(lat1) * Math.sin(lat2) -
    Math.sin(lat1) * Math.cos(lat2) * Math.cos(dLng);
  const brng = (Math.atan2(y, x) * 180) / Math.PI;
  return (brng + 360) % 360;
}

function appendDeduplicatedPoints(target: LatLngPoint[], incoming: LatLngPoint[]) {
  for (const pt of incoming) {
    const prev = target[target.length - 1];
    if (
      !prev ||
      Math.abs(prev.lat - pt.lat) > 1e-6 ||
      Math.abs(prev.lng - pt.lng) > 1e-6
    ) {
      target.push(pt);
    }
  }
}

// ---- OSRM response parsing -------------------------------------------------

function geoJsonToPath(geometry: any): LatLngPoint[] {
  const coords: unknown = geometry?.coordinates;
  if (!Array.isArray(coords)) return [];
  const pts: LatLngPoint[] = [];
  for (const c of coords) {
    if (Array.isArray(c) && Number.isFinite(c[0]) && Number.isFinite(c[1])) {
      pts.push({ lat: c[1], lng: c[0] });
    }
  }
  return pts;
}

// Map an OSRM maneuver onto the Google-style maneuver codes the UI already understands
function toManeuverCode(type: string, modifier: string): string {
  if (type === 'depart') return 'DEPART';
  if (type === 'arrive') return 'ARRIVE';
  switch (modifier) {
    case 'left':
      return 'TURN_LEFT';
    case 'slight left':
      return 'TURN_SLIGHT_LEFT';
    case 'sharp left':
      return 'TURN_SHARP_LEFT';
    case 'right':
      return 'TURN_RIGHT';
    case 'slight right':
      return 'TURN_SLIGHT_RIGHT';
    case 'sharp right':
      return 'TURN_SHARP_RIGHT';
    case 'uturn':
      return 'UTURN_LEFT';
    default:
      return 'STRAIGHT';
  }
}

function buildInstruction(type: string, modifier: string, name: string): string {
  const onto = name ? ` onto ${name}` : '';
  const along = name ? ` along ${name}` : '';
  switch (type) {
    case 'depart':
      return name ? `Head out along ${name}` : 'Start walking along the route';
    case 'arrive':
      return 'Arrive at the artwork';
    case 'roundabout':
    case 'rotary':
      return `Go around the square${onto}`;
    case 'new name':
    case 'continue':
      return modifier && modifier !== 'straight'
        ? `Keep ${modifier}${onto}`
        : `Continue straight${along}`;
    case 'end of road':
    case 'fork':
    case 'turn':
    default: {
      if (!modifier || modifier === 'straight') return `Continue straight${along}`;
      if (modifier === 'uturn') return 'Turn around';
      if (modifier.startsWith('slight')) return `Keep ${modifier}${onto}`;
      return `Turn ${modifier}${onto}`;
    }
  }
}

function parseOsrmLeg(
  leg: any,
  origin: LatLngPoint,
  destination: LatLngPoint
): ComputedWalkingLegResult {
  const directDistanceMeters = Math.max(0, Math.round(getDistanceKm(origin, destination) * 1000));
  const path: LatLngPoint[] = [];
  const steps: WalkingStep[] = [];

  for (const rawStep of Array.isArray(leg?.steps) ? leg.steps : []) {
    const stepPath = geoJsonToPath(rawStep?.geometry);
    appendDeduplicatedPoints(path, stepPath);

    const type = String(rawStep?.maneuver?.type || '');
    const modifier = String(rawStep?.maneuver?.modifier || '');
    // OSRM emits a zero-length "arrive" step at the end of each leg; the UI shows arrival separately
    if (type === 'arrive' && !(rawStep?.distance > 0)) continue;

    const distMeters = Number.isFinite(rawStep?.distance)
      ? rawStep.distance
      : computePolylineLengthMeters(stepPath);
    const durMillis = Number.isFinite(rawStep?.duration) ? Math.round(rawStep.duration * 1000) : 0;
    steps.push({
      instruction: buildInstruction(type, modifier, String(rawStep?.name || '').trim()),
      maneuver: toManeuverCode(type, modifier),
      distanceMeters: distMeters,
      durationMillis: durMillis,
      distanceText: formatDistance(distMeters),
      durationText: formatWalkingDuration(durMillis),
      path: stepPath,
      startLocation: stepPath[0] || origin,
      endLocation: stepPath[stepPath.length - 1] || destination,
    });
  }

  if (path.length < 2) {
    return buildUnavailableResult(
      origin,
      destination,
      'UNAVAILABLE',
      'No walkable pedestrian geometry was returned for this segment.'
    );
  }

  const rawDist = Number.isFinite(leg?.distance) ? leg.distance : computePolylineLengthMeters(path);
  const rawDur = Number.isFinite(leg?.duration)
    ? leg.duration * 1000
    : Math.round((rawDist / 1.25) * 1000);

  return {
    status: 'OK',
    path,
    steps,
    distanceText: formatDistance(rawDist),
    durationText: formatWalkingDuration(rawDur),
    distanceMeters: Math.round(rawDist),
    durationMillis: Math.round(rawDur),
    directDistanceMeters,
  };
}

class RoutingError extends Error {
  constructor(public readonly status: 'UNAVAILABLE' | 'QUOTA_EXCEEDED', message: string) {
    super(message);
  }
}

/** Request a walking route through all `points` (in order) and return OSRM's legs. */
async function requestOsrmLegs(points: LatLngPoint[]): Promise<any[]> {
  const coords = points.map((p) => `${p.lng.toFixed(6)},${p.lat.toFixed(6)}`).join(';');
  const url =
    `${OSRM_BASE_URL}/route/v1/${OSRM_PROFILE}/${coords}` +
    '?overview=false&geometries=geojson&steps=true&continue_straight=false';

  let response: Response;
  try {
    response = await fetch(url);
  } catch {
    throw new RoutingError('UNAVAILABLE', 'Network error while requesting walking directions.');
  }

  if (response.status === 429) {
    throw new RoutingError(
      'QUOTA_EXCEEDED',
      'The walking-route server is rate limiting requests. Try again in a minute.'
    );
  }

  let body: any = null;
  try {
    body = await response.json();
  } catch {
    // fall through to the error below
  }

  if (!response.ok || body?.code !== 'Ok' || !Array.isArray(body?.routes?.[0]?.legs)) {
    const code = String(body?.code || response.status);
    throw new RoutingError(
      'UNAVAILABLE',
      code === 'NoRoute' || code === 'NoSegment'
        ? 'No continuous pedestrian walkway or bridge route was found between these points.'
        : 'Walking directions could not be calculated along Venice pedestrian walkways.'
    );
  }

  const legs = body.routes[0].legs;
  if (legs.length !== points.length - 1) {
    throw new RoutingError('UNAVAILABLE', 'The walking-route server returned an incomplete route.');
  }
  return legs;
}

function routingErrorToResult(
  err: unknown,
  origin: LatLngPoint,
  destination: LatLngPoint
): ComputedWalkingLegResult {
  if (err instanceof RoutingError) {
    return buildUnavailableResult(origin, destination, err.status, err.message);
  }
  return buildUnavailableResult(
    origin,
    destination,
    'UNAVAILABLE',
    'Walking directions could not be calculated along Venice pedestrian walkways.'
  );
}

export function buildUnavailableResult(
  origin: LatLngPoint,
  destination: LatLngPoint,
  status: 'UNAVAILABLE' | 'QUOTA_EXCEEDED',
  errorReason: string
): ComputedWalkingLegResult {
  const directDistanceMeters = Math.max(0, Math.round(getDistanceKm(origin, destination) * 1000));
  return {
    status,
    path: [], // Never draw a straight-line polyline as a walking route
    steps: [], // Never synthesize fake turn-by-turn steps
    distanceText: 'Unavailable',
    durationText: 'Unavailable',
    distanceMeters: null,
    durationMillis: null,
    directDistanceMeters,
    errorReason,
  };
}

/**
 * Fetch a single walking leg between two coordinates from OSRM.
 * Never substitutes a straight-line polyline or fabricated metrics on failure.
 */
export async function fetchSingleWalkingLeg(
  origin: LatLngPoint,
  destination: LatLngPoint,
  options?: { bypassCache?: boolean }
): Promise<ComputedWalkingLegResult> {
  const directKm = getDistanceKm(origin, destination);
  const directMeters = Math.max(0, Math.round(directKm * 1000));

  // Only treat literally co-located points (<= 2m) as already arrived; anything > 2m must route via pedestrian network
  if (directKm <= 0.002) {
    return {
      status: 'OK',
      path: [origin, destination],
      steps: [
        {
          instruction: 'You are at the artwork location',
          maneuver: 'ARRIVE',
          distanceMeters: directMeters,
          durationMillis: 0,
          distanceText: formatDistance(directMeters),
          durationText: '< 1 min',
          path: [origin, destination],
          startLocation: origin,
          endLocation: destination,
        },
      ],
      distanceText: formatDistance(directMeters),
      durationText: '< 1 min',
      distanceMeters: directMeters,
      durationMillis: 0,
      directDistanceMeters: directMeters,
    };
  }

  const cacheKey = toPairKey(origin, destination);
  const existingCached = !options?.bypassCache ? getCachedLeg(cacheKey) : null;
  if (existingCached) {
    return existingCached;
  }

  if (cacheKey in inFlightRequests) {
    return inFlightRequests[cacheKey];
  }

  const requestPromise = (async (): Promise<ComputedWalkingLegResult> => {
    try {
      const [leg] = await requestOsrmLegs([origin, destination]);
      const result = parseOsrmLeg(leg, origin, destination);
      if (result.status === 'OK') {
        setCachedLeg(cacheKey, result);
      }
      return result;
    } catch (err) {
      return routingErrorToResult(err, origin, destination);
    } finally {
      delete inFlightRequests[cacheKey];
    }
  })();

  inFlightRequests[cacheKey] = requestPromise;
  return requestPromise;
}

/**
 * Fetch an entire multi-stop pedestrian route in one OSRM request (chunked for long trails),
 * keeping per-leg street geometry and turn-by-turn steps. Falls back to per-leg requests when
 * a chunk fails (e.g. one unreachable stop) so the valid legs still render.
 */
export async function fetchMultiStopWalkingRoute(stops: LatLngPoint[]): Promise<MultiStopRouteResult> {
  if (stops.length < 2) {
    return {
      legs: [],
      overallStatus: 'OK',
      totalDistanceMeters: 0,
      totalDurationMillis: 0,
      failedLegCount: 0,
    };
  }

  // Serve immediately from cache if every pair is already cached
  const cachedLegs: ComputedWalkingLegResult[] = [];
  for (let i = 0; i < stops.length - 1; i++) {
    const cached = getCachedLeg(toPairKey(stops[i], stops[i + 1]));
    if (!cached) break;
    cachedLegs.push(cached);
  }
  if (cachedLegs.length === stops.length - 1) {
    return summarizeMultiStopLegs(cachedLegs);
  }

  if (stops.length === 2) {
    return summarizeMultiStopLegs([await fetchSingleWalkingLeg(stops[0], stops[1])]);
  }

  const allLegs: ComputedWalkingLegResult[] = [];
  let chunkStart = 0;
  while (chunkStart < stops.length - 1) {
    const chunkEnd = Math.min(stops.length - 1, chunkStart + MAX_STOPS_PER_REQUEST - 1);
    const chunkStops = stops.slice(chunkStart, chunkEnd + 1);

    try {
      const legs = await requestOsrmLegs(chunkStops);
      for (let i = 0; i < chunkStops.length - 1; i++) {
        const parsed = parseOsrmLeg(legs[i], chunkStops[i], chunkStops[i + 1]);
        if (parsed.status === 'OK') {
          setCachedLeg(toPairKey(chunkStops[i], chunkStops[i + 1]), parsed);
        }
        allLegs.push(parsed);
      }
    } catch (err) {
      if (err instanceof RoutingError && err.status === 'QUOTA_EXCEEDED') {
        for (let i = 0; i < chunkStops.length - 1; i++) {
          allLegs.push(routingErrorToResult(err, chunkStops[i], chunkStops[i + 1]));
        }
      } else {
        // Resolve leg-by-leg so valid segments stay walkable while broken ones report cleanly
        for (let i = 0; i < chunkStops.length - 1; i++) {
          allLegs.push(await fetchSingleWalkingLeg(chunkStops[i], chunkStops[i + 1]));
        }
      }
    }

    chunkStart = chunkEnd;
  }

  return summarizeMultiStopLegs(allLegs);
}

function summarizeMultiStopLegs(legs: ComputedWalkingLegResult[]): MultiStopRouteResult {
  let failedLegCount = 0;
  let quotaFailed = false;
  let firstError: string | undefined;
  let sumDist = 0;
  let sumDur = 0;

  for (const leg of legs) {
    if (leg.status !== 'OK') {
      failedLegCount += 1;
      if (leg.status === 'QUOTA_EXCEEDED') quotaFailed = true;
      if (!firstError && leg.errorReason) firstError = leg.errorReason;
    } else {
      sumDist += leg.distanceMeters ?? 0;
      sumDur += leg.durationMillis ?? 0;
    }
  }

  const overallStatus: RouteStatus =
    failedLegCount === 0 ? 'OK' : quotaFailed ? 'QUOTA_EXCEEDED' : 'UNAVAILABLE';

  return {
    legs,
    overallStatus,
    totalDistanceMeters: failedLegCount === legs.length ? null : Math.round(sumDist),
    totalDurationMillis: failedLegCount === legs.length ? null : Math.round(sumDur),
    failedLegCount,
    errorReason: firstError,
  };
}

/**
 * Calculate geodesic distance in kilometers between two GPS coordinates (Haversine formula).
 * Note: Returns direct straight-line distance only, NOT pedestrian walking distance.
 */
export function getDistanceKm(coord1: LatLngPoint, coord2: LatLngPoint): number {
  const R = 6371;
  const dLat = ((coord2.lat - coord1.lat) * Math.PI) / 180;
  const dLng = ((coord2.lng - coord1.lng) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((coord1.lat * Math.PI) / 180) *
      Math.cos((coord2.lat * Math.PI) / 180) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

export function computePolylineLengthMeters(path: LatLngPoint[]): number {
  if (!path || path.length < 2) return 0;
  let total = 0;
  for (let i = 0; i < path.length - 1; i++) {
    total += getDistanceKm(path[i], path[i + 1]) * 1000;
  }
  return total;
}

/**
 * Project a point onto segment AB using local equirectangular scaling accurate at Venice latitude (~45.43°).
 */
function projectPointOntoSegment(
  p: LatLngPoint,
  a: LatLngPoint,
  b: LatLngPoint
): { closestPoint: LatLngPoint; distanceMeters: number; t: number } {
  const cosLat = Math.cos((p.lat * Math.PI) / 180);
  const metersPerDegLat = 111320;
  const metersPerDegLng = 111320 * cosLat;

  const ax = (a.lng - p.lng) * metersPerDegLng;
  const ay = (a.lat - p.lat) * metersPerDegLat;
  const bx = (b.lng - p.lng) * metersPerDegLng;
  const by = (b.lat - p.lat) * metersPerDegLat;

  const dx = bx - ax;
  const dy = by - ay;
  const lenSq = dx * dx + dy * dy;

  if (lenSq < 1e-9) {
    return {
      closestPoint: a,
      distanceMeters: Math.hypot(ax, ay),
      t: 0,
    };
  }

  const t = Math.max(0, Math.min(1, -(ax * dx + ay * dy) / lenSq));
  const closestX = ax + t * dx;
  const closestY = ay + t * dy;

  return {
    closestPoint: {
      lat: a.lat + t * (b.lat - a.lat),
      lng: a.lng + t * (b.lng - a.lng),
    },
    distanceMeters: Math.hypot(closestX, closestY),
    t,
  };
}

/**
 * Compute minimum perpendicular distance in meters from `point` to a polyline path.
 */
export function distanceFromPointToPolylineMeters(
  point: LatLngPoint,
  path: LatLngPoint[]
): {
  distanceMeters: number;
  nearestSegmentIndex: number;
  nearestPoint: LatLngPoint;
} {
  if (!path || path.length === 0) {
    return { distanceMeters: Infinity, nearestSegmentIndex: 0, nearestPoint: point };
  }
  if (path.length === 1) {
    return {
      distanceMeters: getDistanceKm(point, path[0]) * 1000,
      nearestSegmentIndex: 0,
      nearestPoint: path[0],
    };
  }

  let minDist = Infinity;
  let bestSeg = 0;
  let bestPoint = path[0];

  for (let i = 0; i < path.length - 1; i++) {
    const proj = projectPointOntoSegment(point, path[i], path[i + 1]);
    if (proj.distanceMeters < minDist) {
      minDist = proj.distanceMeters;
      bestSeg = i;
      bestPoint = proj.closestPoint;
    }
  }

  return {
    distanceMeters: minDist,
    nearestSegmentIndex: bestSeg,
    nearestPoint: bestPoint,
  };
}

/**
 * Split a polyline into `behindPath` (portion already traversed behind `userLocation`)
 * and `aheadPath` (remaining path forward from `userLocation`), matching turn-by-turn navigation tracks.
 */
export function splitPolylineAtLocation(
  path: LatLngPoint[],
  userLocation: LatLngPoint | null | undefined,
  options?: { maxSnapDistanceMeters?: number; minSegmentMeters?: number }
): {
  behindPath: LatLngPoint[];
  aheadPath: LatLngPoint[];
  distanceMeters: number;
} {
  if (!path || path.length < 2) {
    return { behindPath: [], aheadPath: [], distanceMeters: Infinity };
  }
  if (!userLocation) {
    return { behindPath: [], aheadPath: path, distanceMeters: Infinity };
  }

  const maxSnapMeters = options?.maxSnapDistanceMeters ?? 120;
  const minSegMeters = options?.minSegmentMeters ?? 2;

  const { distanceMeters, nearestSegmentIndex, nearestPoint } =
    distanceFromPointToPolylineMeters(userLocation, path);

  if (!Number.isFinite(distanceMeters) || distanceMeters > maxSnapMeters) {
    return { behindPath: [], aheadPath: path, distanceMeters };
  }

  const behindRaw: LatLngPoint[] = [];
  appendDeduplicatedPoints(behindRaw, path.slice(0, nearestSegmentIndex + 1));
  appendDeduplicatedPoints(behindRaw, [nearestPoint]);

  const aheadRaw: LatLngPoint[] = [];
  appendDeduplicatedPoints(aheadRaw, [nearestPoint]);
  appendDeduplicatedPoints(aheadRaw, path.slice(nearestSegmentIndex + 1));

  const behindLen = computePolylineLengthMeters(behindRaw);
  const aheadLen = computePolylineLengthMeters(aheadRaw);

  const behindPath = behindRaw.length >= 2 && behindLen >= minSegMeters ? behindRaw : [];
  const aheadPath = aheadRaw.length >= 2 && aheadLen >= minSegMeters ? aheadRaw : [];

  return {
    behindPath,
    aheadPath,
    distanceMeters,
  };
}

/**
 * Dynamically calculate remaining walking distance, remaining ETA, and active step progress
 * along a computed pedestrian polyline.
 */
export function computeRemainingRouteMetrics(
  userLocation: LatLngPoint | null,
  path: LatLngPoint[],
  steps: WalkingStep[],
  totalDistanceMeters: number | null,
  totalDurationMillis: number | null
): RemainingRouteMetrics | null {
  if (!path || path.length < 2 || totalDistanceMeters === null || totalDurationMillis === null) {
    return null;
  }

  const fullPolyMeters = Math.max(1, computePolylineLengthMeters(path));
  const baselineDist = Math.max(totalDistanceMeters, 1);

  if (!userLocation) {
    return {
      remainingDistanceMeters: Math.round(totalDistanceMeters),
      remainingDurationMillis: Math.round(totalDurationMillis),
      remainingDistanceText: formatDistance(totalDistanceMeters),
      remainingDurationText: formatWalkingDuration(totalDurationMillis),
      liveStepIndex: 0,
      currentStepRemainingMeters: steps[0]?.distanceMeters ?? null,
      currentStepRemainingText: steps[0]?.distanceText ?? null,
      distanceFromRouteMeters: 0,
    };
  }

  const { distanceMeters: distOffRoute, nearestSegmentIndex, nearestPoint } =
    distanceFromPointToPolylineMeters(userLocation, path);

  // Sum polyline distance from projected point -> end of polyline
  let remainingPolyMeters =
    getDistanceKm(nearestPoint, path[nearestSegmentIndex + 1]) * 1000;
  for (let i = nearestSegmentIndex + 1; i < path.length - 1; i++) {
    remainingPolyMeters += getDistanceKm(path[i], path[i + 1]) * 1000;
  }

  // Scale proportionally onto the reported route distance/duration
  const progressFraction = Math.max(0, Math.min(1, remainingPolyMeters / fullPolyMeters));
  const remainingDistanceMeters = Math.max(
    0,
    Math.round(baselineDist * progressFraction)
  );
  const remainingDurationMillis = Math.max(
    0,
    Math.round(totalDurationMillis * progressFraction)
  );

  // Determine active WalkingStep using segment projection onto each step's polyline
  let liveStepIndex = 0;
  let currentStepRemainingMeters: number | null = null;

  if (steps.length > 0) {
    let bestStepDist = Infinity;
    for (let i = 0; i < steps.length; i++) {
      const s = steps[i];
      const stepPts =
        s.path.length >= 2
          ? s.path
          : s.startLocation && s.endLocation
          ? [s.startLocation, s.endLocation]
          : [];
      if (stepPts.length === 0) continue;
      const d = distanceFromPointToPolylineMeters(userLocation, stepPts).distanceMeters;
      if (d < bestStepDist) {
        bestStepDist = d;
        liveStepIndex = i;
      }
    }

    const activeStep = steps[liveStepIndex];
    if (
      activeStep?.endLocation &&
      liveStepIndex < steps.length - 1 &&
      getDistanceKm(userLocation, activeStep.endLocation) * 1000 < 10
    ) {
      liveStepIndex += 1;
    }

    const currStep = steps[liveStepIndex];
    if (currStep) {
      const currPts =
        currStep.path.length >= 2
          ? currStep.path
          : currStep.startLocation && currStep.endLocation
          ? [currStep.startLocation, currStep.endLocation]
          : [];
      if (currPts.length >= 2) {
        const proj = distanceFromPointToPolylineMeters(userLocation, currPts);
        let remStep =
          getDistanceKm(proj.nearestPoint, currPts[proj.nearestSegmentIndex + 1]) * 1000;
        for (let k = proj.nearestSegmentIndex + 1; k < currPts.length - 1; k++) {
          remStep += getDistanceKm(currPts[k], currPts[k + 1]) * 1000;
        }
        currentStepRemainingMeters = Math.max(1, Math.round(remStep));
      } else {
        currentStepRemainingMeters = Math.round(currStep.distanceMeters);
      }
    }
  }

  return {
    remainingDistanceMeters,
    remainingDurationMillis,
    remainingDistanceText: formatDistance(remainingDistanceMeters),
    remainingDurationText: formatWalkingDuration(remainingDurationMillis),
    liveStepIndex,
    currentStepRemainingMeters,
    currentStepRemainingText:
      currentStepRemainingMeters !== null ? formatDistance(currentStepRemainingMeters) : null,
    distanceFromRouteMeters: Math.round(distOffRoute),
  };
}

/**
 * Reorder route stops so that Stop 1 is always the nearest artifact to the user's current GPS location.
 * Cycles the route stops so that the nearest waypoint becomes index 0 (Stop 1) and retains route continuity.
 */
export function optimizeRouteStopsForLocation(
  trail: { stops: { monumentId: string; order: number; [key: string]: any }[]; [key: string]: any },
  userLocation?: LatLngPoint | null,
  monumentsList: { id: string; coordinates: LatLngPoint }[] = []
) {
  if (!userLocation || !trail || trail.stops.length <= 1) {
    return trail;
  }

  let minDistance = Infinity;
  let nearestIndex = 0;

  trail.stops.forEach((stop, index) => {
    const m = monumentsList.find((item) => item.id === stop.monumentId);
    if (m) {
      const dist = getDistanceKm(userLocation, m.coordinates);
      if (dist < minDistance) {
        minDistance = dist;
        nearestIndex = index;
      }
    }
  });

  if (nearestIndex === 0) {
    return trail;
  }

  const reorderedStops = [
    ...trail.stops.slice(nearestIndex),
    ...trail.stops.slice(0, nearestIndex),
  ].map((stop, idx) => ({
    ...stop,
    order: idx + 1,
  }));

  return {
    ...trail,
    stops: reorderedStops,
  };
}
