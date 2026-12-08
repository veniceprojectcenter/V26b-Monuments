import { CuratedTrail, RouteStop } from '../types';
import { MONUMENTS } from './monuments';

function calcDirectDistanceMeters(
  a: { lat: number; lng: number },
  b: { lat: number; lng: number }
): number {
  const R = 6371000;
  const dLat = ((b.lat - a.lat) * Math.PI) / 180;
  const dLng = ((b.lng - a.lng) * Math.PI) / 180;
  const h =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((a.lat * Math.PI) / 180) *
      Math.cos((b.lat * Math.PI) / 180) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(h), Math.sqrt(1 - h));
  return Math.round(R * c);
}

function buildTrailStops(monumentIds: string[]): {
  stops: RouteStop[];
  totalKm: number;
  estimatedMinutes: number;
} {
  let totalDirectMeters = 0;
  const stops: RouteStop[] = [];

  for (let i = 0; i < monumentIds.length; i++) {
    const curr = MONUMENTS.find((m) => m.id === monumentIds[i]);
    if (!curr) continue;

    let legDirectMeters = 0;
    if (stops.length > 0) {
      const prev = MONUMENTS.find((m) => m.id === stops[stops.length - 1].monumentId);
      if (prev) {
        legDirectMeters = Math.max(0, calcDirectDistanceMeters(prev.coordinates, curr.coordinates));
        totalDirectMeters += legDirectMeters;
      }
    }

    const legMinutesEst = legDirectMeters > 0 ? Math.max(1, Math.round(legDirectMeters / 70)) : 0;
    const codeLabel = curr.monumentCode ? `${curr.monumentCode} • ${curr.surveyCode}` : curr.surveyCode;
    stops.push({
      monumentId: curr.id,
      order: stops.length + 1,
      walkingTimeMinutes: legMinutesEst,
      walkingDistanceMeters: legDirectMeters,
      highlightNote: curr.generalNotes
        ? `${curr.category} (${codeLabel}) — Field note: "${curr.generalNotes}"`
        : `${curr.category} recorded at ${curr.coordinates.formatted} (${codeLabel}).`,
      bridgesToCross: 0,
    });
  }

  const totalKm = Number(Math.max(0.05, totalDirectMeters / 1000).toFixed(2));
  const estimatedMinutes = Math.max(5, Math.round(totalDirectMeters / 65) + stops.length * 2);

  return { stops, totalKm, estimatedMinutes };
}

function pickTrailCover(monumentIds: string[]): string {
  const matched = monumentIds
    .map((id) => MONUMENTS.find((m) => m.id === id))
    .filter((m): m is NonNullable<typeof m> => Boolean(m));
  return (
    matched.find((m) => m.hasAccessibleImage)?.imageUrl ||
    matched[0]?.imageUrl ||
    MONUMENTS[0]?.imageUrl ||
    ''
  );
}

// Western Dorsoduro cluster (longitudes ~12.3158 to ~12.3215)
const westernIds = [
  'fdf6d2ca-404c-4495-b106-78f5b74cf264', // DD187 Relief
  '77ab94b1-62a5-4f90-a860-e8f45cae4bd4', // DD188 Relief
  '02ec60c9-b6c3-406d-8f67-9494d9ea0c33', // DD207 Relief
  'd5799c9e-ef48-49fd-9f4a-92952e26d5b6', // DD209 Relief
  '9ef098d3-7154-4e47-8db5-e249c21617d9', // DD212 Relief
  '77a3e50b-9245-4f7c-8ff0-b4ebd72608c3', // DD226 Statue
  '5def2281-7b8d-4524-995a-d9e604ade96b', // DD175 Relief
  '9149a57b-278a-4348-a62f-1618ac4a7771', // DD241 Statue
];

// Central Dorsoduro loop (longitudes ~12.3215 to ~12.3256)
const centralIds = [
  '15f0e12b-9d45-4347-8575-8429c503ad04', // DD335 Statue
  'c5dc11bf-762e-4a24-b17c-1764a8705e6a', // DD302 Relief
  '4c785d10-3f20-4e58-b587-0b7b4602d5f1', // DD330 Statue
  '9ffda6e2-0b0c-4c47-944c-918ae361d6f4', // DD303 Relief
  'd31f22a9-77fc-4ff2-8927-e07159a2173b', // DD326 Statue
  'ad816acc-d136-436b-89d0-ee096b501d1f', // DD325 Relief
  '79caf5f1-4674-499e-ac3d-a149e8fb9bc8', // DD318 Relief
  'fe9749ee-6288-4f8c-be32-4baf9dd1d3eb', // DD349 Relief
  'fab0e713-0633-4c0c-99a1-634c4c512886', // DD135 Relief
];

// Eastern Dorsoduro cluster (longitudes ~12.3256 to ~12.3338)
const easternIds = [
  '939ae128-ed80-48d9-8620-9bbc8b8b842e', // DD137 Relief ("2 in 1")
  'e15f389c-7ba1-4ca6-b3b9-871fe0543856', // DD117 Relief ("Tons of patere on building too")
  'f1db57d7-3d19-4fa1-a34a-da7f905bc755', // DD291 Relief
  'b52ca5d9-7a70-4e4a-8ab7-c8f3478adb65', // DD273 Relief
  'bcb82eea-2d12-4e82-a9b7-888d1d2125f5', // DD087 Statue
  '7e6d614e-91a8-4bb1-85bc-32d95a42a9ff', // DD012 Relief
  '79d32ea7-76d2-495f-9c3b-4b6886ba96e6', // DD008 Relief
];

// Central San Marco walkable cluster
const sanMarcoIds = [
  '694130ce-440f-4f9e-9a70-fd2fcba7862f',
  'b589a786-d1f4-4528-98c2-8294dfd0f4bf',
  '79afe4c1-71b5-4abc-80cf-983377911345',
  'cf2ea4d7-bab6-4742-bb07-bff6d809e0c8',
  '7d8a7202-89bc-4199-81dd-80870d29e688',
  'e7b521a9-7652-456d-8bf6-fbe13671276c',
  '62af9f24-c25d-493b-b870-1ff20a343bd8',
];

// San Polo walkable cluster
const sanPoloIds = [
  'dd0c8833-c020-4dfc-89f9-f5d834c1475f',
  'd3512e37-2c1f-45fc-b6cd-8d0f5c370ada',
  '32e69126-bb5c-4774-b4b2-6005bfd59612',
  '58ccb3bd-b647-4ae8-99e8-8181404d91fc',
  'f207fe91-896c-4fb8-846e-effcfa6afca0',
  'f8743a32-f101-48be-b91d-b8f34c41bb4d',
  '71e0fc90-9890-4863-a04c-c68e3400d485',
];

// Giudecca walkable waterfront cluster
const giudeccaIds = [
  'a1e05a70-b3bf-46e6-8ff3-b111ed52d628',
  '78f53b42-46c1-432f-a75e-9230d94c0533',
  '8450e147-f002-40e5-ba89-240084641890',
  'e03437b0-4c76-4b4e-9863-4de967bb8e65',
  'cdce3168-2a4e-48e7-8ae7-eb6bf8ea53e0',
  '2e1ba89e-63d6-4cbe-995d-7a4a6d4aa127',
  '11598798-62cd-44b9-8950-2083045ee5ef',
];

const westernMetrics = buildTrailStops(westernIds);
const centralMetrics = buildTrailStops(centralIds);
const easternMetrics = buildTrailStops(easternIds);
const sanMarcoMetrics = buildTrailStops(sanMarcoIds);
const sanPoloMetrics = buildTrailStops(sanPoloIds);
const giudeccaMetrics = buildTrailStops(giudeccaIds);

export const CURATED_TRAILS: CuratedTrail[] = [
  {
    id: 'dorsoduro-central-survey',
    number: 'TRAIL 01',
    title: 'Dorsoduro Central Survey Walk',
    description:
      'Pedestrian route linking 9 documented statues and reliefs across central Dorsoduro.',
    distanceKm: centralMetrics.totalKm,
    estimatedMinutes: centralMetrics.estimatedMinutes,
    stopsCount: centralMetrics.stops.length,
    imageUrl: pickTrailCover(centralIds),
    featuredBadge: 'Dorsoduro',
    tags: ['Dorsoduro', 'Statues & Reliefs', 'Heritage Walk'],
    sestieriCovered: ['Dorsoduro'],
    vaporettoAccessStop: 'San Basilio / Zattere (Dorsoduro)',
    stops: centralMetrics.stops,
  },
  {
    id: 'dorsoduro-west-survey',
    number: 'TRAIL 02',
    title: 'Western Dorsoduro Artworks',
    description:
      'Walking loop covering 8 documented statues and facade reliefs in western Dorsoduro.',
    distanceKm: westernMetrics.totalKm,
    estimatedMinutes: westernMetrics.estimatedMinutes,
    stopsCount: westernMetrics.stops.length,
    imageUrl: pickTrailCover(westernIds),
    tags: ['Dorsoduro', 'Statues', 'Reliefs'],
    sestieriCovered: ['Dorsoduro'],
    vaporettoAccessStop: 'San Basilio (Dorsoduro)',
    stops: westernMetrics.stops,
  },
  {
    id: 'dorsoduro-east-survey',
    number: 'TRAIL 03',
    title: 'Eastern Dorsoduro Reliefs',
    description:
      'Explore 7 documented sites in eastern Dorsoduro, including multi-relief facades noted in the field.',
    distanceKm: easternMetrics.totalKm,
    estimatedMinutes: easternMetrics.estimatedMinutes,
    stopsCount: easternMetrics.stops.length,
    imageUrl: pickTrailCover(easternIds),
    tags: ['Dorsoduro', 'Reliefs', 'Field Notes'],
    sestieriCovered: ['Dorsoduro'],
    vaporettoAccessStop: 'Zattere (Dorsoduro)',
    stops: easternMetrics.stops,
  },
  {
    id: 'san-marco-central-survey',
    number: 'TRAIL 04',
    title: 'San Marco Heritage Circuit',
    description:
      'Pedestrian survey walk connecting 7 documented statues and reliefs in central San Marco.',
    distanceKm: sanMarcoMetrics.totalKm,
    estimatedMinutes: sanMarcoMetrics.estimatedMinutes,
    stopsCount: sanMarcoMetrics.stops.length,
    imageUrl: pickTrailCover(sanMarcoIds),
    featuredBadge: 'San Marco',
    tags: ['San Marco', 'Statues & Reliefs', 'Heritage Walk'],
    sestieriCovered: ['San Marco'],
    vaporettoAccessStop: 'San Marco Vallaresso / Rialto',
    stops: sanMarcoMetrics.stops,
  },
  {
    id: 'san-polo-central-survey',
    number: 'TRAIL 05',
    title: 'San Polo Calli & Campi Walk',
    description:
      'Walkable 7-stop route through San Polo connecting surveyed public statues and facade reliefs.',
    distanceKm: sanPoloMetrics.totalKm,
    estimatedMinutes: sanPoloMetrics.estimatedMinutes,
    stopsCount: sanPoloMetrics.stops.length,
    imageUrl: pickTrailCover(sanPoloIds),
    featuredBadge: 'San Polo',
    tags: ['San Polo', 'Statues & Reliefs', 'Heritage Walk'],
    sestieriCovered: ['San Polo'],
    vaporettoAccessStop: 'San Silvestro / Rialto Mercato',
    stops: sanPoloMetrics.stops,
  },
  {
    id: 'giudecca-waterfront-survey',
    number: 'TRAIL 06',
    title: 'Giudecca Canal Survey Walk',
    description:
      'Explore 7 documented reliefs along the Giudecca waterfront and interior fondamente.',
    distanceKm: giudeccaMetrics.totalKm,
    estimatedMinutes: giudeccaMetrics.estimatedMinutes,
    stopsCount: giudeccaMetrics.stops.length,
    imageUrl: pickTrailCover(giudeccaIds),
    featuredBadge: 'Giudecca Island',
    tags: ['Giudecca', 'Reliefs', 'Heritage Walk'],
    sestieriCovered: ['Guidecca'],
    vaporettoAccessStop: 'Palanca / Redentore (Giudecca)',
    stops: giudeccaMetrics.stops,
  },
];
