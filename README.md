# realtime-tracking-frontend

Web UI for the realtime tracking engine, built with Next.js (App Router), React and Tailwind CSS.
Screens currently run on mock data.

## Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Development server on http://localhost:5173 |
| `npm run build` | Production build |
| `npm run start` | Serve the production build on port 5173 |
| `npm run lint` | ESLint |
| `npm run typecheck` | Type check |

The engine uses port 3000, so this app uses 5173.

## Environment

| Variable | Description |
|----------|-------------|
| `NEXT_PUBLIC_SITE_URL` | Public URL, used for canonical links, sitemap and social previews |

See [docs/arquitectura.md](docs/arquitectura.md).
