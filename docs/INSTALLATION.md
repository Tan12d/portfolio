# Installation and Local Setup

## Prerequisites
- **Node.js 22** (developed on v22.14.0) and **npm 11** (11.12.1)
- **Git**
- A modern browser (Chrome, Edge, Firefox, Safari)

## Steps
```bash
git clone <repository-url> portfolio
cd portfolio
npm install
npm run dev
```
Open http://localhost:3000. Add `?boot=off` to skip the intro while developing.

## Environment variables (optional)
The site runs without any keys; features that need them stay off. To enable them, create an env file in the project root with the names in [ENVIRONMENT.md](ENVIRONMENT.md) and restart the dev server.

## Database (optional)
Create a Firestore database in a Firebase project, add the rules from [SECURITY.md](SECURITY.md), then set `FIREBASE_PROJECT_ID` and `FIREBASE_API_KEY`. See [DATABASE.md](DATABASE.md).

## Commands
| Command | What it does |
|---|---|
| `npm run dev` | Development server on port 3000 (Turbopack) |
| `npx tsc --noEmit -p .` | Type check (safe while dev runs) |
| `npm run build` | Production build (**stop the dev server first**) |
| `npm run start` | Serve the production build |

## First run is slow
The first compile after starting (or after deleting `.next`) can take a minute. Later loads take a second or two.
