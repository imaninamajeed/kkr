# Archive

Superseded code kept for reference only — not part of the build.

## legacy-vite-app/

The original static multi-page dashboard (Vite + hand-written HTML/CSS/JS, Dockerized).
Replaced by the Next.js app at the repo root. Kept here so the historical
implementation and mock data (`src/js/app.js`) remain easy to reference while
porting remaining content.

- `src/` — 14 HTML pages, `css/styles.css`, `js/app.js`
- `config/vite.config.mjs` — old Vite config
- `docker/`, `.dockerignore` — old container setup (replaced by Vercel deployment)
- `scripts/` — old dev/Docker lifecycle scripts
- `docs/` — old development/Docker docs
- `env/.env.example` — old env template (see root `.env.example` for the current one)
- `package.json` / `package-lock.json` — old npm/Vite dependency set (replaced by root `package.json` + `pnpm-lock.yaml`)
