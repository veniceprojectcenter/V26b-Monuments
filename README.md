# PreserVenice: Reliefs, Statues & Monuments App

A mobile-friendly web app for discovering, identifying, and supporting the public art of Venice, Italy. Point your camera at a relief, statue, or monument and the app's **Lens** matches it against a surveyed dataset of **402 artworks** (475 reference photos) across 10 Venice regions, then shows the piece's recorded details. You can also browse the full collection, follow curated walking trails, view everything on a GIS map, and pledge support for restoration.

Built by a team of four as a Worcester Polytechnic Institute (WPI) Interactive Qualifying Project (IQP) in Venice, Italy, October to December 2026.

<!-- Add 2-3 clean screenshots here (Explore, Lens result, GIS map). Example:
![Explore screen](docs/explore.png)
-->

## Features

- **Lens: identify an artwork from a photo.** Take a photo or upload one (JPEG, PNG, WebP, HEIC). The server first checks for an exact match against the reference photos, then falls back to a multimodal Gemini comparison against shortlisted candidates. Device GPS is used, when available, to help narrow the candidates. If nothing matches confidently, the app says so instead of guessing.
- **Collection.** Browse the dataset by type (statues, reliefs, monuments) and by region, with photos, coordinates, artist and date where recorded, and field notes.
- **Explore.** An overview with a GIS radar of all surveyed works, an Artwork of the Day, and quick navigation by region.
- **GIS map.** An interactive Google Maps view of surveyed artworks across the Venetian lagoon.
- **Curated trails.** Six walking routes (Dorsoduro, San Marco, San Polo, and Giudecca) with stops, distances, and estimated times, plus a custom route builder.
- **Trail photos.** Signed-in visitors can share photos along the three Dorsoduro survey trails (see [Security](#security)).
- **Support.** A citizen survey form for reporting uncatalogued artworks, and donation cards for each regional collection.

## The dataset

The data comes from the team's ArcGIS Survey123 field survey.

| | |
|---|---|
| Artworks | 402 (304 reliefs, 97 statues, 1 monument) |
| Regions | 10 (Dorsoduro, San Marco, San Polo, Castello, Giudecca, Murano, Torcello, Burano, Lido, Mazzorbo) |
| Reference photos | 475 |
| Fields | Type, region, coordinates, artist, date, field notes, photos |

Records and images live in `public/assets/aistudio/` and are wrapped by `src/data/surveyDataset.ts`.

## Tech stack

- **Frontend:** React 19, TypeScript, Vite, Tailwind CSS, Motion, Lucide icons
- **Maps:** OpenStreetMap tiles via Leaflet (`react-leaflet`), walking directions from OSRM
- **Backend:** Node.js and Express (`server.ts`), which serves the app and the recognition API
- **AI:** Google Gemini through the `@google/genai` SDK (server-side)
- **Data and auth:** Firebase (Google sign-in) and Cloud Firestore for trail photos
- **Tooling:** Bun, ESLint, VS Code, Google AI Studio

## Getting started

### Prerequisites

- [Bun](https://bun.sh)
- A [Gemini API key](https://aistudio.google.com/apikey) (needed for Lens)

### Run locally

```bash
git clone https://github.com/SDPT-v26bmonu/Reliefs-Statues-Monuments-App.git
cd Reliefs-Statues-Monuments-App

bun install
cp .env.example .env     # then fill in your keys (see below)
bun run dev              # starts the server, default http://localhost:3000
```

### Environment variables

| Variable | Purpose |
|---|---|
| `GEMINI_API_KEY` | Gemini API access for the Lens recognition endpoint |
| `VITE_OSRM_URL` | Optional OSRM server for walking directions (defaults to the public FOSSGIS foot router) |
| `APP_URL` | URL where the app is hosted (used for self-referential links) |

Never commit your `.env` file.

### Other scripts

```bash
bun run build   # production build with Vite
bun run lint    # type-check with tsc
```

To check the server and dataset, open `/api/health`.

## Project structure

```
.
├── server.ts                  # Express server and /api/lens/recognize endpoint
├── src/
│   ├── App.tsx                # Tab navigation: Explore, Collection, Lens, Routes, Support, Settings
│   ├── components/            # UI screens and modals
│   ├── data/                  # Monument, route, and survey dataset modules
│   ├── services/trailPhotos.ts# Firestore access for trail photos
│   └── utils/                 # Directions and iOS image helpers
├── public/assets/aistudio/    # Survey123 records, photos, and Lens test cases
├── firestore.rules            # Firestore security rules
├── firebase-blueprint.json    # Firestore data schema
└── security_spec.md           # Security specification for trailPhotos
```

## Security

Firestore access is deny-by-default. Trail photo uploads require a signed-in user with a verified email, are limited to the three premade Dorsoduro trails, store no personal information beyond a display name, and cannot be edited after posting. Only the original uploader can delete a photo. The full specification is in [`security_spec.md`](security_spec.md).

## Project status

This is a student prototype. Working today: Lens recognition, the collection, the GIS map, curated trails, and trail photo sharing. Still prototype-level:

- **Donations** collect a pledge amount and show a thank-you message, but no payment processor is connected yet.
- **Citizen survey** submissions are validated and captured in the form, but are not yet uploaded to the Survey123 database.
- **Settings** (tidal alerts, offline map tiles) are interface mockups.

## Team

WPI Interactive Qualifying Project team, Venice, Italy (October to December 2026):

- Blake Gillespie
- Marcus Guarracino
- Zach DeRoche
- Maria Kesablyan

**Advisors:** Ulrike Brisson and Douglas Creed

**Sponsors:** Fabio Carrera and Alireza Dehghan

## Acknowledgments

Created from the [Google AI Studio repository template](https://github.com/google-gemini/aistudio-repository-template). Thank you to our advisors and sponsors for their guidance and support.

## License

This project does not currently have a license. All rights are reserved by the authors.
