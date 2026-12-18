# GeoPharma Quest: Location-Based Pharmacy Education Game

GeoPharma Quest is an educational serious game (academic research prototype) that combines GIS, location-based learning, contextual pharmacy education, and gamification. Pharmacy students explore five **fictional simulation locations** around Jember, East Java, complete missions, answer quizzes, and earn XP. The interface is in Bahasa Indonesia.

> **Disclaimer:** This is an educational simulation. All locations are fictional and do not represent real pharmacies, hospitals, schools, or health facilities. It does not replace professional medical or pharmaceutical consultation.

## Tech stack

- Next.js (App Router) · TypeScript · React · Tailwind CSS v4
- Leaflet + React Leaflet (loaded with `next/dynamic`, `ssr: false`) · OpenStreetMap tiles
- Lucide React icons
- Browser LocalStorage for progress (no database, no API keys, no backend needed for gameplay)

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run start      # serve production build
```

Requires Node.js 20+. No environment variables are needed for gameplay.

> The starter template also contains an optional `/api/health` route that checks a PostgreSQL connection through Drizzle (`src/db`). Gameplay never uses it. When deploying to Vercel without a database, you can delete `src/app/api/health`, `src/db`, and `drizzle.config.json`, and remove `drizzle-orm`, `pg`, `dotenv`, `drizzle-kit`, and `@types/pg` from `package.json`.

## Project structure

```
src/
  app/                 dashboard, map, missions, missions/[id], results, achievements, about
  components/
    layout/            AppShell, AppSidebar, AppHeader, nav items
    dashboard/         DashboardOverview, PlayerProfile, XPProgress, NamePrompt
    map/               MapView (dynamic import), InteractiveMap, MapMarker, LocationPopup
    missions/          MissionCard, MissionDetail, ScenarioPanel, QuizQuestion,
                       AnswerFeedback, MissionResult, ResultsOverview
    gamification/      AchievementCard, AchievementList, ResetProgressDialog
    ui/                ProgressBar, PageHeading, EmptyState, Disclaimer
  data/                locations.geo.json (GeoJSON), locations.ts, missions.ts, achievements.ts
  lib/                 storage.ts, scoring.ts, achievements.ts, game-engine.ts, game-context.tsx
  types/index.ts
public/icons/icon.svg
```

The GeoJSON file is named `locations.geo.json` (instead of `.geojson`) so that Next.js bundlers can import it natively. Its content is standard GeoJSON (`[longitude, latitude]`).

## Game rules

- Correct answer: **10 XP**; completing a mission: **+20 XP**; max **50 XP** per mission.
- XP is awarded only on the **first** completion. Replays (review mode) never award XP again.
- Levels: 1 (0–49), 2 (50–99), 3 (100–149), 4 (150–199), 5 (200+).
- Badges: Penjelajah Pemula, Penjaga Obat, Sahabat Antibiotik, Pembelajar Aktif, GeoPharma Master.
- Saved in LocalStorage (`geopharma-quest:v1`): name, XP, level, completed missions, scores, reflections, achievements, activity, last-played time. Invalid or corrupted data is sanitized safely, and XP is always recomputed from mission records.
- "Reset Progress" (sidebar) asks for confirmation first.

## Push to GitHub

```bash
git init
git add .
git commit -m "GeoPharma Quest"
git branch -M main
git remote add origin https://github.com/<username>/geopharma-quest.git
git push -u origin main
```

## Deploy to Vercel

1. Sign in at [vercel.com](https://vercel.com) with your GitHub account.
2. Click **Add New… → Project** and import the `geopharma-quest` repository.
3. Framework preset: **Next.js** (detected automatically). Build command `npm run build`, no environment variables.
4. Click **Deploy**. Vercel gives you an HTTPS URL, and each `git push` to `main` redeploys.

## Implemented features

Dashboard with profile, XP, level, progress and badges; name onboarding (guest fallback); interactive Leaflet map with five category-coloured markers, popups, completed/incomplete marker styles, legend, reset-view button, tile-error message; mission list and detail pages with scenario, objectives, and instructions; five playable missions with three questions each, immediate feedback and explanations; result screen with score, XP and summary; learning reflection; results history; achievements; about page; responsive layout (sidebar, drawer, bottom navigation).

## Limitations

- Progress lives in one browser's LocalStorage (no cross-device sync, no leaderboard).
- Map tiles need an internet connection; if they fail, a notice appears and the missions remain playable.
- The map uses the public OpenStreetMap tile server, suitable for prototypes and low traffic; use a tile provider for heavy traffic.
- Questions are fixed (no randomization); content should be reviewed by a pharmacy educator before formal use.
