# NITMC Dashboard

National Intelligence Traffic Management Centre — 14 real-time traffic
operations dashboards for Kementerian Kerja Raya Malaysia (KKR). Built with
Next.js (App Router), Tailwind CSS, shadcn/ui and Lucide icons.

## Project structure

```
.
├── src/
│   ├── app/
│   │   ├── (dashboard)/         # one route per dashboard, sharing the app shell
│   │   │   ├── layout.tsx       # sidebar + presentation-mode provider
│   │   │   ├── page.tsx         # Executive Dashboard ("/")
│   │   │   ├── operation/ ...   # Operation, TDC, Smart Traffic Light, Bus,
│   │   │   │                    # Journey, City Planner, Social, Map Service,
│   │   │   │                    # Predictive, Sustainability, Road Safety,
│   │   │   │                    # Bottleneck, Data Quality, Admin
│   │   ├── layout.tsx           # root layout: fonts, theme, tooltip/toast providers
│   │   └── globals.css          # design tokens (ported from the legacy CSS palette)
│   ├── components/
│   │   ├── ui/                  # shadcn/ui primitives
│   │   └── dashboard/           # shared widgets (KPI card, charts, map, junction
│   │                            # diagram, device list, status badge, ...)
│   ├── lib/
│   │   ├── data/                # typed mock data per dashboard
│   │   ├── nav.ts                # sidebar navigation config
│   │   └── utils.ts
│   └── hooks/
├── archive/                      # superseded code kept for reference (see below)
└── public/
```

## Requirements

- Node.js 20+
- [pnpm](https://pnpm.io/) — this project uses pnpm exclusively (see
  `packageManager` in `package.json`). Enable it with `corepack enable` if
  you don't have it yet.

## Getting started

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
pnpm build   # production build
pnpm start   # run the production build locally
pnpm lint    # eslint
```

## Environment variables

Copy `.env.example` to `.env.local` and fill in a Google Maps JavaScript API
key:

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY` | Powers the live map + traffic layer on every dashboard that shows one. Without it, map cards render a placeholder instead of failing. |

The key must have the **Maps JavaScript API** enabled, billing configured,
and its HTTP referrer restrictions must include the origins you run the app
from (e.g. `http://localhost:3000/*` for local dev and your Vercel domain for
production) — otherwise Google renders its own "This page can't load Google
Maps correctly" dialog inside the map card.

## Deploying on Vercel

This is a standard Next.js app — Vercel detects the framework and the
`pnpm-lock.yaml` automatically, and `packageManager` in `package.json` pins
the pnpm version via Corepack. No `vercel.json` is required.

1. Import the repository into Vercel.
2. Add `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY` as an environment variable in the
   Vercel project settings (Production/Preview/Development as needed), and
   add the deployment's domain to that key's HTTP referrer allow-list in the
   Google Cloud Console.
3. Deploy — the build command (`pnpm build`) and output are auto-detected.

## `archive/`

The original static Vite + hand-written HTML/CSS/JS implementation (and its
Docker setup) is preserved under `archive/legacy-vite-app/` for reference —
see `archive/README.md`. It is not part of the Next.js build.
