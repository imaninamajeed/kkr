# Local Development

## Requirements

- Node.js
- npm

## Quick start (recommended)

```bash
scripts/dev.sh
```

This single script validates `.env` exists (creating it from `env/.env.example` if missing), runs `npm install` if dependencies are missing, starts the dev server(s) concurrently, prints the local and network URLs on port `26061`, and stops everything cleanly on Ctrl+C.

## Manual setup

```bash
npm install
cp env/.env.example .env
```

Edit `.env` at the repo root and set `VITE_GOOGLE_MAPS_API_KEY` if Google Maps features are needed.

## Run

```bash
npm run dev -- --port 5173
```

Then open `http://localhost:5173`.

`npm run dev` invokes Vite with `config/vite.config.mjs`, which sets the app root to `src/` and loads environment variables from the repo root `.env` — this all happens automatically via the `npm run dev`/`build`/`preview` scripts in `package.json`, so no extra flags are needed day-to-day.

## Build

```bash
npm run build      # outputs to dist/ at the repo root
npm run preview     # serve the production build locally
```
