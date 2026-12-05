# Iron Man

A canvas side-scroller built with Vite and TypeScript. Fly, dodge buildings, planes, and clouds, collect energy tokens, and shoot blasts.

Play it here: [https://nik00did.github.io/iron-man_game_version_2.0/](https://nik00did.github.io/iron-man_game_version_2.0/)

Version **2.2**. Author: [nik00did](https://github.com/nik00did).

## Layout

npm workspaces monorepo:

| Path | Role |
| --- | --- |
| `web/` | Browser game (Vite + TypeScript) |
| `api/` | Node.js API (Express + TypeScript + MongoDB) |
| root | Shared tooling (ESLint, Prettier, Husky) and workspace scripts |

## Play

- First launch asks for a **callsign** (username) and stores it in `localStorage`
- **Arrows** — move
- **Enter** — start
- **Space** — shoot (ammo from energy tokens, up to 3)
- **P** or **Escape** — pause / resume

Score is flight time plus collected tokens. Leaderboard entries are `username — score`.  
The sky still shifts every 40 seconds. Obstacle speed increases after each 40s spawn window, once the screen has cleared and a 5s empty flight has passed.

## Setup

Requires Node.js 22.

```bash
npm install
cp api/.env.example api/.env
cp web/.env.example web/.env
npm run dev:stack
```

`dev:stack` starts local Mongo via Homebrew (`db:up`), then web + API.  
If Mongo is already running, use `npm run dev:all` alone.

API needs MongoDB. Set `MONGODB_URI` in `api/.env` (local Mongo or Atlas), for example:

```bash
MONGODB_URI=mongodb://127.0.0.1:27017/iron-man
```

For web↔api scores, set in `web/.env`:

```bash
VITE_API_URL=http://localhost:3000
```

Without `VITE_API_URL`, the web app still works and keeps scores in `localStorage` only.

Then open the local Vite URL (usually `http://localhost:5173/`).  
API listens on `http://localhost:3000`.

To run services separately: `npm run dev:web` and/or `npm run dev:api`.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run db:up` | Start local MongoDB (Homebrew `mongodb-community`) |
| `npm run db:down` | Stop local MongoDB |
| `npm run dev:stack` | `db:up` then web + API |
| `npm run dev:all` | Start web + API together |
| `npm run dev` / `npm run dev:web` | Start the web Vite server |
| `npm run dev:api` | Start the API server (`api/`) |
| `npm run build` | Production build for `web/` |
| `npm run preview` | Serve the production build |
| `npm test` | Run web then api tests (sequential) with a combined summary |
| `npm run test:web` | Run Jest tests in `web/` only |
| `npm run test:api` | Run Jest tests in `api/` only |
| `npm run test:coverage` | Run web tests with coverage |
| `npm run typecheck` | TypeScript check for `web/` + `api/` |
| `npm run lint` | ESLint for `web/` + `api/` |
| `npm run lint:fix` | ESLint with auto-fix |
| `npm run format` | Prettier |

CI on `main` also deploys the `web/` production build to GitHub Pages.
