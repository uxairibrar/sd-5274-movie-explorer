# Movie Explorer

A Vue 3 + TypeScript application to search for movies, view their details and keep a list of favorites. Movie data comes from a simulated (mock) API.

> **Status:** project foundation. The Vue application has not been initialised yet, see the [roadmap](docs/roadmap.md).

## Features (planned)

- Search movies by title, with a debounced search
- Movie details page: plot, cast, director, release year and genres
- Favorites list, managed with Pinia and persisted in `localStorage`
- Loading and error states, plus handling for invalid routes
- Lazy-loaded routes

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
| Linting | ESLint + Prettier |

## Getting started

_Added once the Vue application is initialised._

### Prerequisites

- Node.js (version will be pinned during application setup)
- npm

### Install and run

```bash
npm install
npm run dev
```

### Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the dev server |
| `npm run build` | Type-check and build for production |
| `npm run preview` | Preview the production build |
| `npm run type-check` | Run `vue-tsc` |
| `npm run lint` | Lint the code |
| `npm run format` | Format with Prettier |
| `npm run test` | Run unit and component tests |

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
