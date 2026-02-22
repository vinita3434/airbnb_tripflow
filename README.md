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

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173). Try searching for **Budapest**, **Vienna**, **Prague**, or **Central Europe**.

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

## Stack

- React 18 + TypeScript
- Vite
- React Router
- Tailwind CSS

## Project structure

- `src/pages/` — Search, Discover, Preview, Customize, Book
- `src/data/mockItineraries.ts` — Mock itineraries and destination filter
- `src/types.ts` — Shared types for stays, experiences, itineraries
