# Tripflow — Curated Itineraries from Real Travelers

AI-powered itinerary recommender for the PRD: turn aggregated stay, experience, and review data into structured, editable trip templates.

## User flow (PRD)

1. **Search** — User searches for a destination (e.g. Budapest).
2. **Discover** — Sees curated trip patterns (3-day, 5-day, multi-city).
3. **Preview** — Views itinerary feed with stays and experiences.
4. **Customize** — Swaps activities, adjusts duration, adds cities.
5. **Book** — Confirms full or partial itinerary in one flow.

## Prerequisites: Node.js & npm

If you see `npm: command not found`, install Node.js (npm is included). On macOS, pick one:

**Option A — Official installer**  
1. Go to [nodejs.org](https://nodejs.org) and download the **LTS** version.  
2. Run the installer, then restart your terminal.  
3. Check: `node -v` and `npm -v`.

**Option B — Homebrew** (if you use Homebrew)  
```bash
brew install node
```

**Option C — nvm** (Node Version Manager; good for multiple Node versions)  
```bash
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.7/install.sh | bash
# Restart terminal, then:
nvm install --lts
nvm use --lts
```

After Node is installed, continue below.

## Run locally

**Frontend only (uses in-app static data):**
```bash
npm install
npm run dev
```
Open [http://localhost:5173](http://localhost:5173).

**Frontend + backend (real API):**

1. **Set the API URL**  
   A `.env` file in the project root already has:
   ```bash
   VITE_API_URL=http://localhost:3001
   ```
   If you don’t have `.env`, copy it: `cp .env.example .env` and make sure that line is there.

2. **Run the backend** (in one terminal):
   ```bash
   npm install
   npm run server
   ```
   You should see: `Tripflow API running at http://localhost:3001`

3. **Run the frontend** (in a second terminal):
   ```bash
   npm run dev
   ```
   Then open [http://localhost:5173](http://localhost:5173). The app will load itineraries from the API.

**Or run both in one go:**  
`npm run dev:all` starts the server and the frontend together (requires `concurrently`, which is in `package.json`).

With the server running, the app fetches itineraries from `GET /api/itineraries?destination=...` and `GET /api/itineraries/:id`. Suggested themes come from `GET /api/suggested`.

## Host it

The app is a static build. After `npm run build`, the output is in `dist/`. You can host that folder on any static host.

### Vercel (recommended)

1. Push this repo to GitHub (if you haven’t already).
2. Go to [vercel.com](https://vercel.com) and sign in with GitHub.
3. Click **Add New… → Project**, import this repo.
4. Leave **Build Command** as `npm run build` and **Output Directory** as `dist`.
5. Click **Deploy**. Vercel will build and give you a URL (e.g. `your-project.vercel.app`).

Routing is already set up via `vercel.json`, so links like `/discover` and `/itinerary/...` work.

### Netlify

1. Push to GitHub, then go to [netlify.com](https://netlify.com) and sign in.
2. **Add new site → Import an existing project** → choose your repo.
3. Build command: `npm run build`, publish directory: `dist`.
4. Deploy. The included `public/_redirects` sends all routes to `index.html` for client-side routing.

### Other hosts

Run `npm run build`, upload the contents of `dist/` to any static host (e.g. GitHub Pages, Cloudflare Pages, AWS S3 + CloudFront). Ensure the server serves `index.html` for every path (SPA fallback) so React Router works.

---

## Backend & real data

- **Backend:** Express server in `server/`. Endpoints: `GET /api/itineraries?destination=&days=`, `GET /api/itineraries/:id`, `GET /api/suggested`. Run with `npm run server` (port 3001).
- **GPT itineraries (recommended):** Set `OPENAI_API_KEY` in your `.env` (get a key at [platform.openai.com](https://platform.openai.com/api-keys)). Then for **any** country, region, or city the server will call OpenAI and return **3 itineraries**: for a country/region, 2 focused on that place and 1 longer trip including a neighboring area; for a city, 2 city-only and 1 with neighboring cities. Each itinerary has an attractive GPT-written summary and stays/experiences mapped to days (`dayCheckIn`, `dayIndex`).
- **Real data:** Static itineraries in `server/data/itineraries.js` include route segments (e.g. Vienna → Budapest 245 km). When `OPENAI_API_KEY` is not set, the API falls back to these for a few hardcoded destinations.
- **Google Maps (optional):** Set `GOOGLE_MAPS_API_KEY` for live distance/duration via `GET /api/segment?from=&to=`.

---

## Stack

- React 18 + TypeScript, Vite, React Router, Tailwind CSS
- Express (backend), CORS

## Project structure

- `src/pages/` — Search, Discover, Preview, Customize, Book
- `src/context/TripContext.tsx` — Customization state (duration, removed stays/experiences/cities); final itinerary for Book
- `src/api/client.ts` — API client (fetch itineraries/suggested); fallback to static data if no API
- `server/` — Express API and `server/data/itineraries.js` (real European itineraries + distances)
- `src/types.ts` — Shared types including `RouteSegment` for distance/duration
