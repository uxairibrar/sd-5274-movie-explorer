# CLAUDE.md

Guidance for Claude Code in this repository.

## Project

Movie Explorer: a Vue 3 + TypeScript app to search movies, view details and manage favorites, backed by a simulated (mock) API. It is a take-home assignment, so clean structure, documentation and traceability matter as much as the features.

## Source of truth

| What | Where |
|---|---|
| Tickets | GitHub issues: `gh issue view <n>`. Stay within the issue's acceptance criteria and respect its "Out of scope". |
| Requirements | `docs/requirements.md` (REQ-IDs, acceptance criteria) |
| Plan | `docs/roadmap.md` |
| Decisions | `docs/decisions.md` |
| Progress | `docs/traceability.md` |
| Original brief | `docs/task-brief.pdf`: local only, git-ignored, **never commit it** |

## Tech stack

Vue 3 (Composition API, `<script setup lang="ts">`), TypeScript (strict), Vue Router, Pinia, Vite, sit-onyx + @sit-onyx/icons, Axios + axios-mock-adapter, Vitest + @vue/test-utils, ESLint + Prettier.

Design decisions are recorded in `docs/decisions.md` (D-001 to D-005) and the build order in `docs/implementation-plan.md`. Follow them; if something needs to change, propose a new decision instead of deviating silently.

- Use onyx components and icons before writing custom UI; custom SCSS only for layout.
- Mock failures are off by default; use the query or ID `error` to trigger one (see `docs/implementation-plan.md`, Phase 3).

## Commands

Node 22 (`.nvmrc`).

```bash
npm run dev            # dev server
npm run build          # type-check + production build
npm run type-check     # vue-tsc
npm run lint           # oxlint + ESLint (check only)
npm run lint:fix       # oxlint + ESLint with auto-fix
npm run format         # Prettier (write)
npm run format:check   # Prettier (check only)
npm run test           # Vitest, single run
npm run test:watch     # Vitest, watch mode
```

Run `lint`, `format:check`, `type-check` and `test` before calling any work done; CI runs the same checks plus the build.

Tests live in `src/**/__tests__/*.spec.ts`; the global setup (`src/__tests__/setup.ts`) registers the onyx plugin.

## Folder structure (planned)

```
src/
├── api/           # HTTP client, movie API functions, mock/
├── components/    # presentational components
├── composables/   # useXxx: async state and reusable logic
├── router/        # routes (lazy-loaded), guards
├── stores/        # Pinia: favorites only
├── types/         # shared TS types
└── views/         # one component per route
```

## Code rules

- `<script setup lang="ts">` only. No Options API, no `any`.
- Views don't fetch data directly. They use composables, and only `src/api/` talks to the (mock) backend.
- Async composables return `{ data, loading, error, retry }`. Ignore stale search responses.
- Use `computed` for derived state; lazy-load route components.
- Show user-friendly error messages, never raw errors.
- Add short doc comments to composables, store actions and API functions.
- Add no dependency without a reason in the issue or in `docs/decisions.md`.

## Mock API notes

- Lives in `src/api/mock/` behind the API layer, so the UI doesn't know it's a mock.
- Simulates latency (so loading states are visible) and failures (so error states can be shown) (REQ-022, REQ-023).
- Movie data must include every field the UI needs, including `rating` if filters are built.

## Git workflow

- Branch from `develop`: `feature|fix|chore/<issue>-<slug>`. PRs target `develop`.
- Commit messages: UPPERCASE type prefix (`FEAT`, `FIX`, `DOC`, `CHORE`, …) ending with `Refs #<issue>`; use `/getCommitMessage`.
- Commit, push or open PRs only when asked.

## Definition of done

1. The issue's acceptance criteria are met.
2. Lint, type-check, tests and build pass.
3. `docs/traceability.md` is updated for the affected REQ-IDs.
4. New design choices are recorded in `docs/decisions.md`.

## Commands for Claude

- `/getCommitMessage`: drafts a commit message for the current changes.
- `/getBriefAudit`: audits the project against the brief and requirements.
