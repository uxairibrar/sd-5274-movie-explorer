# Movie Explorer

A Vue 3 + TypeScript application to search for movies, view their details and keep a list of favorites. Movie data comes from a simulated (mock) API.

> **Status:** all features and boosters are built; the quality audit and final documentation are in progress (see the [roadmap](docs/roadmap.md)).

## Features

- All movies listed from the start, 8 per page in a responsive grid (1 to 4 columns)
- Search movies by title, with a debounced search
- Filters for genre, release year range and minimum rating, also usable without a title
- Search, filters and page kept in the URL, so reload, back/forward and shared links restore them
- Sidebar with navigation, search and filters; a drawer on narrow screens
- Movie details page: plot, cast, director, release year, genres and rating
- Favorites list, managed with Pinia, persisted in `localStorage` and kept in sync across open tabs
- Loading and error states, plus handling for invalid routes
- Lazy-loaded routes
- English and German UI, including genre names, with a language dropdown in the header; the choice is remembered

The full list is in [docs/requirements.md](docs/requirements.md).

## Tech stack

| Area | Choice |
|---|---|
| Framework | Vue 3 (Composition API, `<script setup lang="ts">`) |
| Language | TypeScript |
| Routing | Vue Router |
| State | Pinia |
| UI | sit-onyx + @sit-onyx/icons |
| HTTP / mock API | Axios + axios-mock-adapter |
| Build | Vite |
| Testing | Vitest + @vue/test-utils |
| Linting / formatting | oxlint + ESLint, Prettier |
| CI | GitHub Actions |

## Getting started

### Prerequisites

- **Node.js 22** (≥ 22.18; the version is pinned in [`.nvmrc`](.nvmrc), so `nvm use` picks it up). sit-onyx recommends ≥ 22.24.
- npm (comes with Node.js)

### Install and run

```bash
npm ci          # install the exact versions from package-lock.json
npm run dev     # start the dev server at http://localhost:5173
```

### Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the dev server |
| `npm run build` | Type-check and build for production (output in `dist/`) |
| `npm run preview` | Serve the production build locally |
| `npm run type-check` | Type-check with `vue-tsc` |
| `npm run lint` | Lint with oxlint and ESLint (no changes) |
| `npm run lint:fix` | Lint and fix what can be fixed automatically |
| `npm run format` | Format `src/` with Prettier |
| `npm run format:check` | Check formatting without changing files |
| `npm run test` | Run unit and component tests once |
| `npm run test:watch` | Run tests in watch mode |
| `npm run generate:posters` | Regenerate the SVG placeholder posters in `public/posters/` from the mock dataset |

### Continuous integration

Every push and pull request to `develop` or `main` runs lint, format check, type-check, tests and build on Node 22 ([`.github/workflows/ci.yml`](.github/workflows/ci.yml)).

## Workflow

- Every change starts from a GitHub issue and lives on a branch from `develop`: `feature|fix|chore/<issue>-<slug>`.
- Commits use an UPPERCASE type prefix and reference the issue, e.g. `FEAT: debounce search input` … `Refs #5`.
- Pull requests target `develop`; `develop` is merged into `main` for releases.

## Documentation

| Document | Purpose |
|---|---|
| [docs/requirements.md](docs/requirements.md) | Requirements with priorities and acceptance criteria |
| [docs/roadmap.md](docs/roadmap.md) | Milestones and planned work |
| [docs/implementation-plan.md](docs/implementation-plan.md) | How the app is built, phase by phase |
| [docs/architecture.md](docs/architecture.md) | Structure, data flow and conventions (written at the end) |
| [docs/decisions.md](docs/decisions.md) | Design decisions and their reasoning |
| [docs/traceability.md](docs/traceability.md) | Requirement → implementation → test mapping |
| [.claude/CLAUDE.md](.claude/CLAUDE.md) | Project rules for Claude Code (stack, structure, workflow) |
