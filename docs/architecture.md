# Architecture

> **Purpose:** Explains how the app is built: layers, folder structure, routes, data model, state handling and the reasoning behind the main choices. It gives reviewers the big picture before they read the code.

Movie Explorer is a single-page app built with Vue 3 (Composition API, `<script setup lang="ts">`), strict TypeScript, Vue Router, Pinia and the sit-onyx design system. There is no real backend: an Axios mock adapter answers every request in the browser. Each design choice below links to its record in [decisions.md](./decisions.md).

## Layers

The code is split into layers that only call downwards. Views never talk to the API directly.

```mermaid
flowchart TD
    V["Views<br/>src/views/"] --> C["Components<br/>src/components/"]
    V --> Q["Composables<br/>src/composables/"]
    V --> S["Store<br/>src/stores/"]
    Q --> A["API functions<br/>src/api/movieApi.ts"]
    A --> H["Axios client<br/>src/api/client.ts"]
    H --> M["Mock backend<br/>src/api/mock/"]
    S --> L[("localStorage")]
```

| Layer       | Folder             | Responsibility                                                                                      |
| ----------- | ------------------ | --------------------------------------------------------------------------------------------------- |
| Views       | `src/views/`       | One component per route; composes components and calls composables or the store. No business logic. |
| Components  | `src/components/`  | Presentational: data in through props, actions out through emits (`v-model` for the filters).       |
| Composables | `src/composables/` | Async state and reusable logic (`useXxx`).                                                          |
| Store       | `src/stores/`      | Global state: favorites only.                                                                       |
| API         | `src/api/`         | The only code that talks to the backend; validates responses and maps errors.                       |
| Mock        | `src/api/mock/`    | Dataset and request handlers with simulated latency. Never imported by the UI.                      |
| Types       | `src/types/`       | Shared domain types and their runtime type guards.                                                  |
| i18n        | `src/i18n/`        | vue-i18n setup and the `en-US` and `de-DE` messages.                                                |

## Folder structure

```
src/
├── api/
│   ├── client.ts          # shared Axios instance (baseURL /api, 10 s timeout), installs the mock
│   ├── errors.ts          # AppError and the mapping from any request error to it
│   ├── movieApi.ts        # searchMovies, getGenres, getMovieById
│   └── mock/
│       ├── config.ts      # latency, page size, error trigger
│       ├── handlers.ts    # GET /movies, /genres, /movies/:id
│       └── movies.ts      # 50 movies
├── components/            # header, sidebar, title bar, search, filters, cards, states
├── composables/           # useAsync, useMovieSearch, useMovieDetails, useGenres, …
├── i18n/                  # index.ts + locales/en-US.ts, locales/de-DE.ts
├── router/index.ts        # routes (lazy-loaded) and page title keys
├── stores/                # favorites.ts + favoritesStorage.ts
├── types/movie.ts         # domain types and type guards
├── views/                 # HomeView, MovieDetailsView, FavoritesView, NotFoundView
├── App.vue                # app shell: header, sidebar, title bar, router view
└── main.ts                # creates the app, installs Pinia, router, i18n and onyx
```

Tests sit next to the code they test, in `__tests__/` folders (29 spec files).

## Routes

All routes use HTML5 history mode (`createWebHistory`) and are lazy-loaded, so each view is its own chunk (REQ-020).

| Path               | View               | Notes                                                                           |
| ------------------ | ------------------ | ------------------------------------------------------------------------------- |
| `/`                | `HomeView`         | Search, filters and pagination; the state lives in the query string.            |
| `/movie/:id`       | `MovieDetailsView` | No route guard: the view shows its own "movie not found" state for unknown IDs. |
| `/favorites`       | `FavoritesView`    | Favorites from the store; no request needed.                                    |
| `/:pathMatch(.*)*` | `NotFoundView`     | Every other path.                                                               |

Each route has a `meta.titleKey`, which `PageTitleBar` shows as the page's only `<h1>`.

Because of history mode, the host must serve `index.html` for every path. On Vercel, [`vercel.json`](../vercel.json) rewrites all paths to `/index.html`; real files (JS, CSS, images) are still served directly.

## Data model

Defined in [`src/types/movie.ts`](../src/types/movie.ts):

| Type             | Fields                                                                                           | Used for                                    |
| ---------------- | ------------------------------------------------------------------------------------------------ | ------------------------------------------- |
| `MovieSummary`   | `id`, `title`, `releaseDate`, `posterUrl`                                                        | Search results and stored favorites (D-003) |
| `MovieDetails`   | summary + `plot`, `director`, `cast`, `genres`, `rating`, optional `directors` and `castMembers` | The details page                            |
| `CreditedPerson` | `name`, `imageUrl` (or `null`)                                                                   | Director and cast photos                    |
| `Paginated<T>`   | `items`, `total`, `page`, `pageSize`                                                             | Search responses (D-004)                    |
| `MovieFilters`   | `genres`, `yearFrom`, `yearTo`, `minRating`                                                      | Search filters (D-006)                      |

Movie IDs are readable slugs with the release year, such as `inception-2010`. Data from outside the app (API responses, `localStorage`) is typed as `unknown` and checked with type guards (`isMovieSummary`, `isCreditedPerson`, …) before use.

## Mock API

The mock answers inside the browser through `axios-mock-adapter` (D-001). Settings are in [`src/api/mock/config.ts`](../src/api/mock/config.ts).

| Endpoint                                                   | Returns                                                                |
| ---------------------------------------------------------- | ---------------------------------------------------------------------- |
| `GET /movies?q=&page=&genre=&yearFrom=&yearTo=&minRating=` | `Paginated<MovieSummary>`, 8 per page; title match is case-insensitive |
| `GET /genres`                                              | All genres, sorted                                                     |
| `GET /movies/:id`                                          | `MovieDetails`, or 404                                                 |

- **Latency:** random 300 to 900 ms in the app, 0 ms in tests (REQ-022).
- **Errors on demand:** the query or movie ID `error` returns a server error, so error states can be tested without a random failure rate (REQ-023).
- **Images:** posters and photos are hotlinked from Wikimedia and loaded with `referrerpolicy="no-referrer"`. If a poster fails to load, `MoviePoster` shows a labelled placeholder; a missing photo shows the person's initials.

### Error handling

The API layer throws only `AppError`, with one of three kinds:

| Kind       | When                                                         |
| ---------- | ------------------------------------------------------------ |
| `notFound` | HTTP 404                                                     |
| `network`  | No response (offline, timeout)                               |
| `server`   | Any other HTTP error, or a response with an unexpected shape |

The UI shows the translated message for the kind (`errors.<kind>`), never the raw error. Cancelled requests are not errors and are rethrown unchanged.

## State handling

| State                                | Where it lives                    | Why                                                                    |
| ------------------------------------ | --------------------------------- | ---------------------------------------------------------------------- |
| Search text, filters, page           | URL query string                  | Reload, back/forward and shared links restore the same search (D-005). |
| Request state (data, loading, error) | `useAsync` inside each composable | Local to the page that needs it; no global cache.                      |
| Favorites                            | Pinia store + `localStorage`      | Shared across pages and kept between visits (D-003).                   |
| Language                             | vue-i18n + `localStorage`         | Kept between visits (D-007).                                           |
| Sidebar drawer                       | `provideSidebar` / `useSidebar`   | Shared between header button and sidebar.                              |

### Async requests: `useAsync`

Every request goes through [`useAsync`](../src/composables/useAsync.ts), which returns `{ data, loading, error, execute, retry, reset }`:

- Only the latest request may update the state, so a slow, outdated response never overwrites a newer one.
- Starting a new request aborts the previous one through its `AbortSignal`.
- When the component is unmounted, the running request is aborted.
- Data is kept while the next request loads, so the results don't flash away during pagination.

### Search: `useMovieSearch`

The URL is the source of truth (D-005, D-006):

1. Typing and changing filters update local refs; a 400 ms debounce waits for input to pause.
2. The debounced values are written to the URL with `router.replace` (no history entry per keystroke) and the page resets to 1.
3. Changing the page uses `router.push`, so the Back button returns to the previous page.
4. Every URL change runs the search through `useAsync`.

Example: `/?q=star&genre=Adventure&genre=Science+Fiction&yearFrom=1970&minRating=8&page=2`. Without text or filters, every movie is listed (D-008).

### Favorites store

[`favorites.ts`](../src/stores/favorites.ts) is a Pinia setup store with `isFavorite`, `addFavorite`, `removeFavorite` and `toggleFavorite`. It stores movie summaries only, without duplicates (D-003).

[`favoritesStorage.ts`](../src/stores/favoritesStorage.ts) handles `localStorage`:

- The key is versioned (`movie-explorer:favorites:v1`), so a future format change never misreads old data.
- Reading never throws: blocked storage, invalid JSON or invalid entries fall back to an empty list or drop only the broken entries.
- Saving never throws: if storage is full or blocked, the store keeps working in memory.
- The browser's `storage` event applies changes made in other tabs (REQ-033), without echoing them back.

## Layout

The app shell in [`App.vue`](../src/App.vue) uses onyx layout components (D-002, D-008):

- `OnyxAppLayout` with `AppHeader` (app name, language dropdown) as the nav bar.
- `OnyxPageLayout` with `AppSidebar` (Home and Favorites, plus the search field and filters on the home page) and the page content.
- `PageTitleBar` above the routed view.

`HomeView` teleports its search field and filters into the sidebar. Below onyx's `md` breakpoint (993 px) the sidebar becomes a drawer opened from a menu button in the header, and the search field stays on the page. The movie grid shows 1 to 4 cards per row depending on the screen width.

## Internationalisation

vue-i18n runs in Composition API mode with `en-US` (source) and `de-DE` (D-007). The message type is derived from the English file, so a missing German key is a type error. The language starts from the saved choice, then the browser's languages, then English, and onyx's own texts follow the same locale. Genre names stay English in the API and the URL and are translated only for display (`useGenreLabel`).

## Testing

Vitest with `@vue/test-utils` and jsdom; tests live in `__tests__/` folders next to the code. The mock answers instantly in tests, and errors are triggered with the `error` ID or query. CI runs lint, format check, type-check, tests and the production build on every push and pull request to `develop` and `main`.

## Key decisions

| Decision | Choice                                                                                |
| -------- | ------------------------------------------------------------------------------------- |
| D-001    | Mock API with `axios-mock-adapter`, so swapping in a real API changes only `src/api/` |
| D-002    | sit-onyx as the design system; custom styles for layout only                          |
| D-003    | Favorites store movie summaries in versioned `localStorage`                           |
| D-004    | Paginated response envelope from the start                                            |
| D-005    | Search state in the URL                                                               |
| D-006    | Filters as repeated query parameters, combined with the title search                  |
| D-007    | vue-i18n with English and German and a language switcher                              |
| D-008    | Sidebar layout for navigation, search and filters; all movies listed by default       |

The full reasoning for each is in [decisions.md](./decisions.md).
