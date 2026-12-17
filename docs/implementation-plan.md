# Implementation Plan

How the whole application is built, phase by phase: what each phase delivers, the files it creates, how it is tested and when it counts as done. Requirement IDs refer to [requirements.md](./requirements.md); design choices are in [decisions.md](./decisions.md).

This file describes **how** to build, not **how far** we are. Status lives in one place per level: [traceability.md](./traceability.md) for requirements, [roadmap.md](./roadmap.md) for issues.

**Principles**

- Each phase leaves the app in a working state: `lint`, `type-check`, `test` and `build` pass at the end of every phase, locally and in CI.
- Tests are written together with the code they cover, not at the end.
- Accessibility is part of each component's "done", not a later pass: alt text, labels, keyboard use and `aria-live` are built in when the component is written. Phase 10 only audits.
- Logic lives in composables and the store; views only wire things together.
- Build what the requirements need, no more. Prefer one mechanism over two that overlap.
- One issue, branch and PR per phase, and one per booster; milestones (M1–M4) group them.
- Estimates are rough time-boxes. If a phase runs well over, simplify before moving on; the boosters are what gets cut.

## Overview

| Phase | Issue | Name | Requirements | Milestone | Estimate |
|---|---|---|---|---|---|
| 0 | #2 | Project foundation | — | M0 | — |
| 1 | #4 | Vue application, design system and CI | 001, 002, 025, 027 | M1 | 3 h |
| 2 | #5 | Domain types and mock data | 006 | M1 | 1.5 h |
| 3 | #6 | API layer and mock API | 006, 022, 023, 026 | M1 | 2.5 h |
| 4 | #7 | Layout, routing and lazy loading | 004, 020 | M1 | 1 h |
| 5 | #8 | Shared async state and feedback UI | 003, 012, 013 | M2 | 2 h |
| 6 | #9 | Movie search (with URL state) | 008, 009, 019, 021, 032 | M2 | 3 h |
| 7 | #10 | Movie details and invalid IDs | 010, 011, 018 | M2 | 2 h |
| 8 | #11 | Favorites store and persistence | 005, 017, 019 | M2 | 2 h |
| 9 | #12 | Favorites UI | 014, 015, 016 | M2 | 2 h |
| 10 | #13 | Quality audit: tests, accessibility | 030, 034 | M3 | 2 h |
| 11 | #14 | Documentation and delivery | 007, 024 | M3 | 2 h |
| 12 | #15–#18 | Boosters | 028, 029, 031, 033 | M4 | as time allows |

## Decisions applied

Details and reasoning in [decisions.md](./decisions.md).

| Decision | Status | Applies in |
|---|---|---|
| D-001 Mock API with `axios-mock-adapter` | Accepted | Phase 3 |
| D-002 sit-onyx + @sit-onyx/icons | Accepted | Phase 1 |
| D-003 Favorites stored as movie summaries | Accepted | Phase 8 |
| D-004 Paginated response envelope from the start | Accepted | Phase 3, Phase 12 |
| D-005 Search state in the URL is core scope | Accepted | Phase 6 |
| D-006 Search filters: API shape and behaviour | Accepted | Phase 12 (#16) |
| D-007 Internationalisation with vue-i18n and a header language switcher | Accepted | Phase 1, Phase 12 (#17) |
| D-008 Sidebar layout for navigation, search and filters | Accepted | Phase 12 (#37) |

Tooling values: search debounce **400 ms**, Prettier line width **100**.

---

## Phase 0 — Project foundation

Issue #2, merged in PR #3: repository files, documentation, Claude Code configuration and GitHub templates.

---

## Phase 1 — Vue application, design system and CI

**Goal:** an empty, running Vue app with all tooling, the design system and CI in place and no demo content.

**Steps**

1. Scaffold into a **temporary folder**, because `npm create vue@latest .` in a non-empty folder offers to delete existing files:
   ```bash
   cd /tmp && npm create vue@latest movie-explorer-scaffold
   ```
   Options: TypeScript, Router, Pinia, Vitest, ESLint, Prettier. No JSX, no E2E.
2. Copy `src/`, `public/`, `index.html`, `package.json`, `vite.config.ts`, `vitest.config.ts`, `tsconfig*.json`, `env.d.ts`, the ESLint and Prettier configs into the repo. Keep our `README.md` and `.gitignore`.
3. Rename the package to `movie-explorer`, then run `npm install`.
4. Remove the demo components, views, stores and tests. Reduce `App.vue` to `<RouterView />`.
5. Create the folders `api/`, `components/`, `composables/`, `router/`, `stores/`, `types/`, `views/`.
6. Strict TypeScript, Prettier line width 100, npm scripts (`dev`, `build`, `preview`, `type-check`, `lint`, `format`, `test`).
7. Pin Node 22: `.nvmrc` and `"engines"` in `package.json`.
8. Design system (D-002):
   - install `sit-onyx` and `@sit-onyx/icons`
   - register the onyx plugin and import its global styles in `main.ts`
   - render one onyx component and one icon in the placeholder page
   - configure Vitest so onyx components render in tests (plugin registration in a test setup file, CSS handling)
9. CI: `.github/workflows/ci.yml` runs `npm ci`, `lint`, `type-check`, `test` and `build` on Node 22 for pushes and PRs to `develop` and `main`.

**Tests:** a smoke test that mounts `App.vue` **including an onyx component**, proving the design system works in the test environment.

**Done when:** `npm run dev` shows a placeholder page styled with onyx; all checks pass locally and the CI workflow is green; the README "Getting started" section is filled in.

---

## Phase 2 — Domain types and mock data

**Goal:** typed movie data that every later phase builds on.

**Files**

- `src/types/movie.ts`
  ```ts
  interface MovieSummary { id: string; title: string; releaseDate: string; posterUrl: string }
  interface MovieDetails extends MovieSummary {
    plot: string; director: string; cast: string[]; genres: string[]; rating: number
  }
  interface Paginated<T> { items: T[]; total: number; page: number; pageSize: number } // D-004
  ```
- `src/api/mock/movies.ts`: 50 movies with all fields (8 per page, so 7 pages in total; 9 until #37), so that search, filters and pagination have enough data. `rating` is included now so the filters booster needs no data change.
- Posters: local images in `public/posters/` (or generated placeholders), plus a fallback image for missing posters. No external URLs, as they break over time.

**Tests:** check the dataset (unique IDs, all required fields present, every `posterUrl` points to a file that exists).

**Done when:** types compile and the dataset passes its test.

---

## Phase 3 — API layer and mock API

**Goal:** the only code that talks to "the backend", with realistic latency and failures.

**Files**

- `src/api/client.ts`: Axios instance (base URL, timeout).
- `src/api/mock/handlers.ts`: `axios-mock-adapter` routes
  - `GET /movies?query=&page=` → `Paginated<MovieSummary>` (case-insensitive title match). Until pagination is built, the page size is large enough to return every match on page 1 (D-004).
  - `GET /movies/:id` → `MovieDetails`, or **404** for an unknown ID
- `src/api/mock/config.ts`: plain constants, no environment variables.
  - latency: random 300–900 ms; **0 ms when running under Vitest**
  - no random failures
  - deterministic triggers: search query `error` and movie ID `error` return a server error (REQ-023)
- `src/api/movieApi.ts`: `searchMovies(query, page?, signal?)` and `getMovieById(id, signal?)`, with doc comments.
- `src/api/errors.ts`: maps Axios errors to an `AppError` type (`network`, `notFound`, `server`) with a user-friendly message.

**Tests** (latency 0): `movieApi` returns the right shapes; an unknown ID results in `notFound`; the `error` triggers result in a mapped server error; normal queries never fail.

**Done when:** the API functions work from a test, and the UI is still untouched.

---

## Phase 4 — Layout, routing and lazy loading

**Goal:** navigable page shells.

**Files**

- `src/router/index.ts`

  | Path | Name | View |
  |---|---|---|
  | `/` | `home` | `HomeView` |
  | `/movie/:id` | `movie-details` | `MovieDetailsView` |
  | `/favorites` | `favorites` | `FavoritesView` |
  | `/:pathMatch(.*)*` | `not-found` | `NotFoundView` |

  All views are loaded with `() => import(...)`. There is no route guard on `/movie/:id`: IDs are free-form strings, so any ID is passed to the API and an unknown one is handled in the view in Phase 7. This leaves a single not-found path for movies.
- `src/components/AppHeader.vue`: app title plus links to Search and Favorites (the favorites count is added in Phase 9). Uses a `<nav>` landmark.
- `App.vue`: header plus `<RouterView />` inside `<main>`.
- Placeholder views.

**Tests:** the router resolves each path to the right route name; an unknown path resolves to `not-found`.

**Done when:** all pages can be reached through navigation, including with the keyboard; `npm run build` shows a separate chunk per view.

---

## Phase 5 — Shared async state and feedback UI

**Goal:** one consistent way to handle loading, errors and retry, reused by search and details.

Design `useAsync` against its two known consumers (search and details) and no more. If Phase 6 or 7 needs to change its API, change it there rather than adding options up front.

**Files**

- `src/composables/useAsync.ts`: wraps an async function and returns `{ data, loading, error, execute, retry }`. Kept lightweight: no caching, no global state.
  - **request counter:** only the latest request may update state. This alone guarantees that stale responses never overwrite newer results.
  - **`AbortController`:** cancels the previous request. This is an optimisation (fewer wasted requests), not what makes it correct; aborts are not reported as errors. Note this in a code comment.
  - **`onScopeDispose`:** aborts the in-flight request and stops state updates when the component unmounts
- `src/components/LoadingState.vue`: spinner or skeleton, announced through `aria-live="polite"`.
- `src/components/ErrorState.vue`: message plus a **Retry** button, announced through `role="alert"`.
- `src/components/EmptyState.vue`: icon, message and an optional action (reused by search and favorites). Decorative icons are `aria-hidden`.

**Tests:** `useAsync` handles success, error and retry; a slow first request resolving after a fast second one does **not** overwrite the result; no state changes after the scope is disposed; `ErrorState` emits `retry`.

**Done when:** the composable and components are tested and ready to use; the feedback components are announced by screen readers.

---

## Phase 6 — Movie search (with URL state)

**Goal:** debounced title search with a results grid, where the URL is the source of truth for the search (D-005).

**Files**

- `src/composables/useDebounce.ts`: debounced ref (default 400 ms).
- `src/composables/useMovieSearch.ts`
  - reads the initial `query` from `route.query.q` (`page` is added with pagination, #15)
  - the input updates a local `query` ref; the debounced value is written back with `router.replace`, so typing doesn't fill the history
  - reacts to `route.query` changes (back, forward, reload, shared link) and calls `searchMovies` through `useAsync`
  - doesn't search for an empty or whitespace query, and removes `q` from the URL in that case
  - exposes `query`, `results`, `loading`, `error`, `retry`, `hasResults` (computed)
- `src/components/SearchBar.vue`: `v-model` input with a visible or `aria-label` label and a labelled clear button.
- `src/components/MovieCard.vue`: poster with alt text (fallback image), title and release date; the whole card is a single focusable link to `/movie/:id` with a visible focus style.
- `src/components/MovieGrid.vue`: responsive grid of cards (a list for screen readers).
- `HomeView.vue`: brings these together and handles every state (idle prompt, loading, error with retry, no results, results).

**Tests:** `useDebounce` with fake timers; `useMovieSearch` sends a single request after typing stops; opening `/?q=matrix` restores the query and results; `MovieCard` renders its fields, alt text and fallback poster.

**Done when:** typing searches after a pause; each state has a visible UI; reload, back and a copied link keep the search; the search works with the keyboard alone.

---

## Phase 7 — Movie details and invalid IDs

**Goal:** the details page, including a not-found case.

**Files**

- `src/composables/useMovieDetails.ts`: loads by ID through `useAsync` and refetches when the route parameter changes.
- `MovieDetailsView.vue`: poster (with alt text), title as the page `<h1>`, release year (computed from `releaseDate`), plot, director, cast, genres; loading and error states; a back link.
- Unknown ID: a `notFound` error from the API shows an in-page "Movie not found" state with a link back to search. The URL is kept, so the back button works.

**Tests:** the view renders all fields from mocked data; the not-found state appears for an unknown ID.

**Done when:** clicking a card opens the details page; `/movie/does-not-exist` is handled cleanly; focus and headings make sense with a screen reader.

---

## Phase 8 — Favorites store and persistence

**Goal:** global favorites state that survives reloads.

**Files**

- `src/stores/favorites.ts` (Pinia, setup syntax)
  - state: `favorites: MovieSummary[]`
  - getters: `count`, `isFavorite(id)` (computed ID set for O(1) lookup)
  - actions: `addFavorite(movie)`, `removeFavorite(id)`, `toggleFavorite(movie)`
- `src/stores/favoritesStorage.ts` (D-003): `loadFavorites()` and `saveFavorites()` under the key `movie-explorer:favorites:v1`.
  - every `localStorage` access is wrapped in `try/catch` (`SecurityError` on read, `QuotaExceededError` on write)
  - stored data is checked to be an array of valid `MovieSummary` objects; anything else is discarded
  - on failure, the store keeps working in memory and logs a warning; the UI never crashes
- The store loads once when it is created and saves on every change with `watch(..., { deep: true })`.

**Tests:** add, remove and toggle; no duplicates; `isFavorite`; restoring from `localStorage`; corrupted or wrongly shaped data → empty list; a throwing `getItem` or `setItem` doesn't break the store.

**Done when:** the store is fully tested; favorites survive a reload in the browser.

---

## Phase 9 — Favorites UI

**Goal:** users can manage favorites from anywhere.

**Files**

- `src/components/FavoriteButton.vue`: toggle with a clear on/off state, `aria-pressed` and a label that names the movie ("Add *Title* to favorites"); used on the details page and on cards.
- `FavoritesView.vue`: `MovieGrid` of favorites with remove buttons; `EmptyState` with a "Search movies" link when the list is empty.
- `AppHeader.vue`: favorites count badge, included in the link's accessible name.

**Tests:** `FavoriteButton` toggles the store and updates `aria-pressed`; `FavoritesView` shows the list and the empty state.

**Done when:** add from details or a card → appears on Favorites → remove → empty state, all with the keyboard.

---

## Phase 10 — Quality audit

**Goal:** confirm what the earlier phases built in, and close any gaps.

- Review coverage: store, composables and key components must be covered (REQ-030).
- Accessibility audit (REQ-034): check each page with the keyboard only and with an automated checker (e.g. browser devtools / Lighthouse). Fix findings; this is a check, not the first time accessibility is considered.
- Check responsive layout on mobile and desktop.
- Run `/getBriefAudit` and fix every Blocker and Core gap.

**Done when:** the audit shows all Blockers and Core requirements done.

---

## Phase 11 — Documentation and delivery

- README: final setup, scripts, features, project structure, mock API notes (how to trigger errors).
- `docs/architecture.md`: written from what was built: layers, data flow and the reasons behind the main choices.
- `docs/decisions.md`: every decision marked Accepted, with its reasoning.
- `docs/traceability.md`: every row filled in.
- Final check from a fresh clone: `npm ci && npm run lint && npm run type-check && npm run test && npm run build`. CI already runs this on every push; the manual run confirms the README instructions work as written.

**Done when:** a reviewer can clone, run and understand the project from the README alone.

---

## Phase 12 — Boosters (optional)

In order of value for the effort:

| Order | Issue | Booster | Requirement | Notes |
|---|---|---|---|---|
| 1 | #15 | Pagination | 028 | The API already returns `Paginated<T>` (D-004): set a real page size in the mock, add Previous/Next controls and add `page` to the URL next to `q` (D-005) |
| 2 | #16 | Filters | 029 | Genre (checkboxes), year range, minimum rating; applied in the mock API and kept in the URL; genres from `GET /genres`; filters also work without a title (D-006) |
| 3 | #17 | Internationalisation | 031 | vue-i18n with `en` and `de`; all UI strings in locale files; header language switcher, choice remembered (D-007) |
| 4 | #18 | Cross-tab sync | 033 | `storage` event listener in the favorites store |
| 5 | #37 | Sidebar layout | 004, 008, 015, 029 | Navigation, search and filters in a sidebar, drawer on narrow screens, page title bar, all movies by default (D-008) |

Not listed here: sit-onyx (REQ-027) is set up in Phase 1 (D-002), and search state in the URL (REQ-032) is part of Phase 6 (D-005).

Each booster is a separate commit and must not break the core requirements.

**After the boosters:** repeat the full delivery check from Phase 11 (fresh clone, `npm ci`, lint, type-check, test, build), run `/getBriefAudit` again, and update the README, traceability and roadmap for the boosters that were added.
