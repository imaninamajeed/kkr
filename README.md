# KKR Dashboard

Static multi-page dashboard served with Vite, dockerized for deployment.

## Project Structure

```
.
├── src/                     # Application source
│   ├── css/styles.css
│   ├── js/app.js
│   └── *.html               # index.html + one page per dashboard (operation, bus, journey, ...)
├── config/
│   └── vite.config.mjs      # Vite config (root=src/, envDir=repo root, build outDir=dist/)
├── docker/
│   ├── Dockerfile           # build context is the repo root, see comments in the file
│   └── docker-compose.yml   # exposes the app on host port 26061
├── scripts/                 # dev.sh (local dev) + Docker lifecycle wrapper scripts (build/up/down/restart/rebuild/logs/status/health)
├── docs/
│   ├── development.md       # local (non-Docker) setup and run instructions
│   └── docker.md            # Docker/Compose usage, ports, env vars, restart policy
├── env/
│   └── .env.example         # template — copy to .env at the repo root
├── tests/                   # reserved for future automated tests
├── .env                     # actual secrets (gitignored), created from env/.env.example
├── .dockerignore            # must stay at repo root — Docker requires it in the build context root
├── package.json / package-lock.json
└── README.md
```

Root-level `package.json`, `.dockerignore`, and `.env` stay at the repo root by convention/requirement (npm, Docker, and Vite all expect them there); everything else is grouped by purpose.

## Requirements

- Node.js
- npm
- Docker + Docker Compose (for containerized runs)

## Local Development

See [docs/development.md](docs/development.md) for full details. Quick start:

```bash
scripts/dev.sh
```

This validates `.env`, installs dependencies if needed, and starts the dev server on `http://localhost:26061` (and the printed network URL), stopping cleanly on Ctrl+C.

```bash
npm run build      # production build -> dist/
npm run preview    # preview the production build
```

## Docker

See [docs/docker.md](docs/docker.md) for full details. Quick start using the wrapper scripts (recommended — they handle the `-f`/`--env-file` flags for you):

```bash
scripts/docker-build.sh
scripts/docker-up.sh
scripts/docker-health.sh
scripts/docker-logs.sh
scripts/docker-down.sh
```

The app is exposed on host port `26061` and reachable from other devices at `http://<server-ip>:26061`. The container restarts automatically (`unless-stopped`) and reads `VITE_GOOGLE_MAPS_API_KEY` from the root `.env` file.

## Environment Variables

| Variable | Purpose |
|---|---|
| `VITE_GOOGLE_MAPS_API_KEY` | Google Maps JavaScript API key, injected into the built pages at Vite startup |

Set it in `.env` at the repo root (copied from `env/.env.example`). Docker Compose reads the same file via `--env-file .env` and passes it into the container.
