# Iron Man

A canvas side-scroller built with Vite and TypeScript. Fly, dodge buildings, planes, and clouds, collect energy tokens, and shoot blasts.

Play it here: [https://nik00did.github.io/iron-man_game_version_2.0/](https://nik00did.github.io/iron-man_game_version_2.0/)

Version **2.2**. Author: [nik00did](https://github.com/nik00did).

## Layout

npm workspaces monorepo:

| Path | Role |
| --- | --- |
| `web/` | Browser game (Vite + TypeScript) |
| `api/` | Node.js API (Express + TypeScript, bootstrap stage) |
| root | Shared tooling (ESLint, Prettier, Husky) and workspace scripts |

## Play

- **Arrows** — move
- **Enter** — start
- **Space** — shoot (ammo from energy tokens, up to 3)
- **P** or **Escape** — pause / resume

Score is flight time plus collected tokens. The sky still shifts every 40 seconds. Obstacle speed increases after each 40s spawn window, once the screen has cleared and a 5s empty flight has passed.

## Setup

Requires Node.js 22.

```bash
npm install
npm run dev
```

Then open the local Vite URL (usually `http://localhost:5173/`).

`npm run dev` and `npm run dev:web` both start only the web app.  
`npm run dev:api` starts the API on `http://localhost:3000`.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` / `npm run dev:web` | Start the web Vite server |
| `npm run dev:api` | Start the API server (`api/`) |
| `npm run build` | Production build for `web/` |
| `npm run preview` | Serve the production build |
| `npm test` | Run Jest tests in `web/` |
| `npm run test:coverage` | Run tests with coverage |
| `npm run typecheck` | TypeScript check for `web/` + `api/` |
| `npm run lint` | ESLint for `web/` + `api/` |
| `npm run lint:fix` | ESLint with auto-fix |
| `npm run format` | Prettier |

CI on `main` also deploys the `web/` production build to GitHub Pages.
