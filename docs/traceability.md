# Traceability Matrix

Maps each requirement in [requirements.md](./requirements.md) to the code that implements it and the tests that verify it. This is the single source of truth for requirement status: update it as features land and use it as the checklist before submitting. Other docs link here instead of repeating status.

**Status:** ⏳ Not started · 🟡 In progress / partial · ✅ Done · ⛔ Won't do (explain in Notes)

## Blockers

| ID | Requirement | Implemented in | Tested in | Status | Notes |
|---|---|---|---|---|---|
| REQ-001 | Vue 3 + TypeScript | `package.json`, `tsconfig.app.json` (strict) | `npm run type-check` (CI) | ✅ | |
| REQ-002 | `<script setup lang="ts">` | `src/App.vue`, `src/views/HomeView.vue` | — | 🟡 | Applies to every new component; re-checked in Phase 10 |
| REQ-003 | Reusable composables | `src/composables/useAsync.ts`, `useDebounce.ts`, `useMovieSearch.ts` `useMovieDetails.ts` | `src/composables/__tests__/` | ✅ | Async state (#8), debounce and search (#9), movie details (#10) |
| REQ-004 | Vue Router (Home / Details / Favorites) | `src/router/index.ts`, `src/components/AppSidebar.vue`, `src/components/PageTitleBar.vue`, `src/App.vue` | `src/router/__tests__/router.spec.ts`, `AppSidebar.spec.ts`, `PageTitleBar.spec.ts` | ✅ | Home, Details (`/movie/:id`), Favorites and a catch-all not-found route (#7); navigation in the sidebar, page titles from route meta (#37, D-008) |
| REQ-005 | Pinia favorites store | `src/stores/favorites.ts` | `src/stores/__tests__/favorites.spec.ts` | ✅ | Setup store: add, remove, toggle, `isFavorite`, `count`; no duplicates; used by the UI in #12 (#11) |
| REQ-006 | Simulated movie API | `src/types/movie.ts`, `src/api/mock/movies.ts`, `src/api/mock/handlers.ts`, `src/api/movieApi.ts` | `src/api/mock/__tests__/movies.spec.ts`, `src/api/__tests__/movieApi.spec.ts` | ✅ | `axios-mock-adapter` (D-001): `GET /movies` (search, `Paginated<MovieSummary>`, D-004) and `GET /movies/:id` (details or 404); 50-movie dataset with posters and director and cast photos hotlinked from Wikimedia (the generated SVG posters and their script were removed) |
| REQ-007 | README (run, test, lint, deps) | `README.md` (Getting started, Scripts) | — | 🟡 | Setup and scripts documented; finalised in Phase 11 |

## Core

| ID | Requirement | Implemented in | Tested in | Status | Notes |
|---|---|---|---|---|---|
| REQ-008 | Search by title | `src/composables/useMovieSearch.ts`, `src/components/SearchBar.vue`, `src/views/HomeView.vue` | `src/composables/__tests__/useMovieSearch.spec.ts` | ✅ | Case-insensitive title search; loading, error, no-results and results states (#9); an empty search lists every movie, search field in the sidebar (#37, D-008) |
| REQ-009 | Results: title, poster, release date | `src/components/MovieCard.vue`, `src/components/MovieGrid.vue`, `src/components/MoviePoster.vue` | `src/components/__tests__/MovieCard.spec.ts` | ✅ | Poster with alt text, a labelled placeholder when it fails to load (`MoviePoster.vue`), title, localized release date (#9) |
| REQ-010 | Card → details navigation | `src/components/MovieCard.vue` (link), `src/router/index.ts`, `src/views/MovieDetailsView.vue` | `MovieCard.spec.ts`, `router.spec.ts`, `MovieDetailsView.spec.ts` | ✅ | Card links to `/movie/:id`; back link returns to the previous search (#10) |
| REQ-011 | Details: plot, cast, director, year, genres | `src/views/MovieDetailsView.vue`, `src/composables/useMovieDetails.ts`, `src/components/MoviePoster.vue` | `MovieDetailsView.spec.ts`, `useMovieDetails.spec.ts` | ✅ | Plus poster with alt text and placeholder fallback (#10); director and cast with photos, initials when a photo is missing |
| REQ-012 | Loading indicators | `src/components/LoadingState.vue`, `useAsync` (`loading`) | `src/components/__tests__/LoadingState.spec.ts`, `src/composables/__tests__/useAsync.spec.ts` | ✅ | Used by search (#9) and details (#10) |
| REQ-013 | User-friendly error messages | `src/api/errors.ts`, `src/i18n/locales/`, `src/components/ErrorState.vue` | `src/api/__tests__/errors.spec.ts`, `src/components/__tests__/ErrorState.spec.ts`, `src/composables/__tests__/useMovieSearch.spec.ts`, `MovieDetailsView.spec.ts` | ✅ | Search and details show translated messages with Retry (#9, #10; try the query or ID `error`) |
| REQ-014 | Add / remove favorites | `src/components/FavoriteButton.vue`, used in `MovieCard.vue` and `MovieDetailsView.vue` | `FavoriteButton.spec.ts`, `MovieCard.spec.ts`, `FavoritesView.spec.ts` | ✅ | Star toggle on every card and on the details page (#12) |
| REQ-015 | Favorites page | `src/views/FavoritesView.vue`, `AppSidebar.vue` (count badge) | `FavoritesView.spec.ts`, `AppSidebar.spec.ts` | ✅ | Grid of favorites with title, poster and release date, removable via the star (#12); count badge in the sidebar navigation (#37) |
| REQ-016 | Favorites empty state | `src/views/FavoritesView.vue` (`EmptyState`) | `FavoritesView.spec.ts` | ✅ | Message plus a "Search movies" button (#12) |
| REQ-017 | localStorage persistence | `src/stores/favoritesStorage.ts`, `src/stores/favorites.ts` | `src/stores/__tests__/favoritesStorage.spec.ts`, `favorites.spec.ts` | ✅ | Versioned key `movie-explorer:favorites:v1` (D-003); invalid data discarded; storage failures fall back to memory (#11) |
| REQ-018 | Invalid movie ID handling | `src/views/MovieDetailsView.vue` (`isNotFound`), `src/views/NotFoundView.vue` | `MovieDetailsView.spec.ts`, `useMovieDetails.spec.ts`, `router.spec.ts` | ✅ | Unknown ID → in-page "Movie not found" with a link to search, URL kept; unknown paths → not-found route (#10) |
| REQ-019 | Computed properties | `useMovieSearch.ts` (`results`, `hasResults`, `isIdle`), `MovieCard.vue` (date, poster, link), `useMovieDetails.ts` (`isNotFound`, `releaseYear`), `favorites.ts` (`count`, ID set) | `useMovieSearch.spec.ts`, `MovieCard.spec.ts`, `useMovieDetails.spec.ts`, `favorites.spec.ts` | ✅ | Derived state uses `computed` throughout (#9–#11) |
| REQ-020 | Route lazy loading | `src/router/index.ts` (dynamic `import()`) | `src/router/__tests__/router.spec.ts`, `npm run build` | ✅ | Every view is its own chunk (`HomeView`, `MovieDetailsView`, `FavoritesView`, `NotFoundView`) |
| REQ-021 | Debounced search | `src/composables/useDebounce.ts` (400 ms), `useMovieSearch.ts` | `useDebounce.spec.ts`, `useMovieSearch.spec.ts` | ✅ | One request after typing pauses (#9) |
| REQ-022 | Simulated latency | `src/api/mock/config.ts`, `src/api/mock/handlers.ts` | — | ✅ | Random 300–900 ms per request; 0 ms under Vitest |
| REQ-023 | Simulated failures | `src/api/mock/handlers.ts`, `src/api/errors.ts` | `src/api/__tests__/movieApi.spec.ts`, `src/api/__tests__/errors.spec.ts` | ✅ | Query or movie ID `error` returns a 500, mapped to `AppError` `server`; no random failures |
| REQ-024 | Clean, modular, documented code | — | — | ⏳ | |
| REQ-025 | Linting / formatting | `eslint.config.ts`, `.oxlintrc.json`, `.prettierrc.json` | `npm run lint`, `format:check` (CI) | ✅ | |

## Boosters

| ID | Requirement | Implemented in | Tested in | Status | Notes |
|---|---|---|---|---|---|
| REQ-026 | Axios | `src/api/client.ts`, `src/api/movieApi.ts` | `src/api/__tests__/movieApi.spec.ts` | ✅ | Shared instance with `axios-mock-adapter` (D-001) |
| REQ-027 | sit-onyx + icons | `src/main.ts`, `src/views/HomeView.vue` | `src/__tests__/App.spec.ts` | 🟡 | Set up in Phase 1 (D-002); used by every feature phase |
| REQ-028 | Pagination | `src/api/mock/config.ts` (8 per page), `src/composables/useMovieSearch.ts`, `src/views/HomeView.vue` (`OnyxPagination`) | `movieApi.spec.ts`, `useMovieSearch.spec.ts`, `HomeView.spec.ts` | ✅ | Previous/Next and page selection; invalid and too-high pages corrected (#15, D-004); 8 per page for the 4-column grid, range announced to screen readers only, current results stay visible while the next page loads (#37) |
| REQ-029 | Advanced filters | `src/api/mock/handlers.ts` (filtering, `GET /genres` from `MOVIE_GENRES`), `src/api/movieApi.ts`, `src/composables/useMovieSearch.ts`, `useGenres.ts`, `src/components/SearchFilters.vue` | `movieApi.spec.ts`, `useMovieSearch.spec.ts`, `useGenres.spec.ts`, `SearchFilters.spec.ts`, `HomeView.spec.ts` | ✅ | Genre checkboxes, year range, minimum rating; filtered in the mock API, kept in the URL, usable without a title (#16, D-006); collapsible group in the sidebar (#37, D-008) |
| REQ-030 | Vitest + test-utils tests | `vitest.config.ts`, `src/__tests__/setup.ts` | `src/__tests__/App.spec.ts`, `src/i18n/__tests__/detectLocale.spec.ts`, `src/api/mock/__tests__/movies.spec.ts`, `src/api/__tests__/errors.spec.ts`, `src/api/__tests__/movieApi.spec.ts`, `src/router/__tests__/`, `src/components/__tests__/`, `src/composables/__tests__/`, `src/views/__tests__/`, `src/stores/__tests__/` | 🟡 | Tests are added with each phase; coverage reviewed in Phase 10 |
| REQ-031 | vue-i18n | `src/i18n/`, `src/main.ts`, `src/composables/useLocale.ts`, `useGenreLabel.ts`, `src/components/LanguageSwitcher.vue` | `detectLocale.spec.ts`, `savedLocale.spec.ts`, `LanguageSwitcher.spec.ts`, `useGenreLabel.spec.ts` | ✅ | All UI text in `en-US`/`de-DE` files, shared with onyx; header language dropdown, choice remembered; dates and ratings localized (#17, D-007); genre labels translated, values stay English (#37) |
| REQ-032 | Search state in URL | `src/composables/useMovieSearch.ts` | `useMovieSearch.spec.ts`, `HomeView.spec.ts` | ✅ | `?q=` (#9), `?page=` (#15) and filters (#16); reload, back/forward and shared links restore them (D-005, D-006) |
| REQ-033 | Cross-tab favorites sync | `src/stores/favoritesStorage.ts` (`onFavoritesChangedElsewhere`), `src/stores/favorites.ts` | `favoritesStorage.spec.ts`, `favorites.spec.ts` | ✅ | `storage` event on the favorites key; validated like on load; no save loop; listener removed on `$dispose` (#18) |
| REQ-034 | Basic accessibility | `AppHeader.vue` (header landmark, single home link), `AppSidebar.vue` (labelled aside and nav, `aria-current`, drawer button with `aria-expanded`), `PageTitleBar.vue` (one `<h1>` per page), `App.vue` (one `<main>`), `LoadingState.vue` (`aria-live`), `ErrorState.vue` (`role="alert"`), `EmptyState.vue`, `FavoriteButton.vue` (`aria-pressed`, named label), `MovieCard.vue` (title link, poster alt, focus outline), `SearchBar.vue` (labelled, search landmark) | `LoadingState.spec.ts`, `ErrorState.spec.ts`, `AppHeader.spec.ts`, `AppSidebar.spec.ts`, `PageTitleBar.spec.ts`, `App.spec.ts`, `FavoriteButton.spec.ts`, `MovieCard.spec.ts` | 🟡 | Built into each component; audited in Phase 10 |
