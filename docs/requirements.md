# Movie Explorer — Requirements

Requirements for the Movie Search and Details Application, taken from the task description (PDF).

## Classification

| Priority | Meaning |
|---|---|
| **Blocker** | Mandatory technical requirements, constraints and deliverables. |
| **Core** | Essential functionality and quality for a complete application. |
| **Booster** | Optional enhancements that add value. |

**Type:** `Functional` (user-visible behaviour), `Technical` (implementation constraint), `Quality` (non-functional).

**Source:** the PDF section a requirement comes from. `Derived` means the PDF does not ask for it directly, but another requirement implies it or it makes that requirement demonstrable.

Implementation status is tracked in [traceability.md](./traceability.md). Design choices are recorded in [decisions.md](./decisions.md).

---

## 1. Blockers

| ID | Requirement | Type | Source | Acceptance criteria |
|---|---|---|---|---|
| REQ-001 | Use Vue 3 and TypeScript | Technical | Instructions | Project builds with `vue-tsc` type-check passing; no `.js` source files in `src/`. |
| REQ-002 | Use Composition API with `<script setup lang="ts">` | Technical | Instructions | Every SFC uses `<script setup lang="ts">`; no Options API. |
| REQ-003 | Extract reusable logic into composables where appropriate | Technical | Instructions | Shared logic (e.g. debounce, search, movie details fetching) lives in `src/composables/` as `useXxx` functions. |
| REQ-004 | Use Vue Router for navigation between Home, Movie Details and Favorites pages | Technical | Routing, Adv. 4 | Routes exist for `/`, `/movie/:id` and `/favorites`; navigation works without full page reloads. |
| REQ-005 | Use Pinia for the global favorites state, exposing state, getters and actions to list, add, remove and check favorites | Technical | Adv. 1 | Store exposes the favorites list, `addFavorite`, `removeFavorite` and an `isFavorite(id)` getter. |
| REQ-006 | Implement a simulated movie API (`setTimeout` or `axios-mock-adapter`) that provides a search list and per-movie details | Technical | Mock API | Search endpoint returns title, release date and poster; details endpoint returns plot, director, cast, genres and release date. |
| REQ-007 | Provide a README with instructions to run the app, run tests and linters, and the required dependencies | Quality | Deliverables | A new developer can install, run, test and lint the project using only the README. |

## 2. Core

### 2.1 Functional

| ID | Requirement | Type | Source | Acceptance criteria |
|---|---|---|---|---|
| REQ-008 | Search movies by title using a search bar, through asynchronous API requests | Functional | Movie Search | Typing a title shows matching movies; an empty query lists all movies (D-006, D-008). |
| REQ-009 | Display search results as a list or grid, each showing title, poster and release date | Functional | Movie Search | Each result card shows all three fields; a missing poster shows a fallback image. |
| REQ-010 | Navigate to the Movie Details page when a movie title or card is clicked | Functional | Movie Details | Clicking a card routes to `/movie/:id`; the browser back button returns to the results. |
| REQ-011 | Display movie details: plot, cast, director, release year and genres | Functional | Movie Details | All five fields are shown on the details page. |
| REQ-012 | Display loading indicators during asynchronous operations | Functional | Movie Details, Adv. 3 | A loading state is visible while search and details requests are pending. |
| REQ-013 | Handle API failures gracefully with user-friendly error messages | Functional | Mock API, Adv. 3 | A failed request shows a readable message (no raw error) and a way to retry. |
| REQ-014 | Allow users to add and remove movies from favorites | Functional | Favorites | A toggle on the details page (and optionally on cards) adds or removes the movie and reflects its current state. |
| REQ-015 | Provide a Favorites page, reachable from the main navigation, listing favorites with their basic details and allowing removal | Functional | Favorites | The Favorites page shows title, poster and release date per movie; each entry can be removed. |
| REQ-016 | Display a helpful empty state when there are no favorites | Functional | Adv. 4 | An empty Favorites page shows a message and a link to search. |
| REQ-017 | Persist favorites in `localStorage` and restore them when the app reloads | Functional | Favorites, Adv. 5 | Favorites remain after a page reload; corrupted storage does not crash the app. |
| REQ-018 | Handle invalid movie IDs with a navigation guard or fallback redirect | Functional | Adv. 4 | `/movie/<unknown-id>` shows a not-found state or redirects to a NotFound route; unknown paths are handled too. |

### 2.2 Technical and quality

| ID | Requirement | Type | Source | Acceptance criteria |
|---|---|---|---|---|
| REQ-019 | Use computed properties for derived state to optimise rendering | Technical | Instructions, Adv. 2 | Derived values (e.g. favorite status, filtered lists) use `computed`, not recalculation in templates. |
| REQ-020 | Lazy-load routes to reduce bundle size | Technical | Instructions, Adv. 2 | Route components use dynamic `import()`; the build output shows separate chunks per page. |
| REQ-021 | Debounce the search input so requests are sent only after the user stops typing | Technical | Instructions, Adv. 2 | Requests are sent once after about 300–500 ms of inactivity; stale responses do not overwrite newer ones. |
| REQ-022 | Simulate network latency in the mock API | Technical | Derived (Mock API) | Mock responses are delayed so the loading states are visible. |
| REQ-023 | Simulate API failures in the mock API | Technical | Derived (Mock API) | Failures can be triggered (e.g. a configurable failure rate or a special query) to demonstrate REQ-013. |
| REQ-024 | Write clean, modular, well-documented code | Quality | Instructions | Clear folder structure (views, components, composables, stores, api); public functions and composables have doc comments. |
| REQ-025 | Configure linting and formatting | Quality | Derived (Deliverables) | ESLint (and Prettier) configured; `npm run lint` passes with no errors. |

## 3. Boosters

| ID | Requirement | Type | Source | Acceptance criteria |
|---|---|---|---|---|
| REQ-026 | Use Axios for API requests | Technical | Instructions (optional) | The API layer uses an Axios instance. Becomes mandatory if `axios-mock-adapter` is chosen (see D-001). |
| REQ-027 | Use the sit-onyx design system and @sit-onyx/icons | Technical | Instructions (optional) | UI is built with onyx components and icons (see D-002). |
| REQ-028 | Paginate search results with Next/Previous or page controls | Functional | Bonus 1 | Large result sets are split into pages; controls navigate between them. |
| REQ-029 | Filter search results by genre, release date or rating, using checkboxes or dropdowns | Functional | Bonus 2 | At least one filter works; the mock data includes the fields being filtered (including `rating`). |
| REQ-030 | Unit and component tests for the Pinia store and key components, using Vitest and @vue/test-utils | Technical | Bonus 3 | `npm run test` passes; it covers the favorites store, key components and composables. |
| REQ-031 | Internationalise UI labels and messages with vue-i18n | Functional | Bonus 4 | No hard-coded UI strings; at least two locales available. |
| REQ-032 | Keep the search query and page in the URL | Functional | Derived | Reloading or going back restores the same search results. |
| REQ-033 | Sync favorites across browser tabs | Functional | Derived | A change in one tab appears in other open tabs (`storage` event). |
| REQ-034 | Basic accessibility | Quality | Derived | Posters have alt text; cards and controls work with the keyboard; focus is visible. |
