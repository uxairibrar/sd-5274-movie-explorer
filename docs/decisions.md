# Decisions

Short records of the main design choices: what was decided and why. Each entry links to the requirements it affects ([requirements.md](./requirements.md)).

**Status:** `Proposed` (still open) · `Accepted` · `Superseded by D-xxx`

---

## D-001: Mock API approach

**Status:** Accepted
**Related:** REQ-006, REQ-022, REQ-023, REQ-026

**Context:** The brief allows either `setTimeout`-based functions or `axios-mock-adapter`.

**Options:**
- **axios-mock-adapter:** the API layer is shaped like real HTTP (status codes, interceptors, errors), and moving to a real backend only means removing the mock. Adds Axios as a dependency.
- **`setTimeout` promises:** no dependencies and very simple, but it doesn't look like real HTTP, and swapping in a real API later means rewriting the API layer.

**Decision:** `axios-mock-adapter` on top of a shared Axios instance.

**Why:** The UI and composables use the same code path they would use with a real backend; errors arrive as real HTTP statuses (e.g. 404 for an unknown ID). It also covers the optional Axios booster (REQ-026) at no extra cost.

---

## D-002: Design system

**Status:** Accepted
**Related:** REQ-027, REQ-034

**Context:** The brief suggests sit-onyx + @sit-onyx/icons (the company's internal design system), plain SCSS, or another UI library. It is optional, so REQ-027 stays a Booster in `requirements.md`.

**Options:**
- **sit-onyx:** matches the reviewers' own stack and comes with accessible components, at the cost of time spent learning its API.
- **Plain SCSS:** full control, but more UI code to write and maintain, and accessibility is entirely our responsibility.

**Decision:** Use sit-onyx and @sit-onyx/icons, installed and configured in Phase 1.

**Why:**
- It is the reviewing team's own design system, so the code reads like their code.
- Accessible inputs, buttons and feedback components support REQ-034.
- Adding it in Phase 1 avoids rebuilding the UI later.

**Consequences:** Phase 1 must confirm that onyx components render in Vitest (plugin and CSS setup) before feature work depends on them. Custom SCSS is limited to layout and small adjustments.

---

## D-003: Shape of stored favorites

**Status:** Accepted
**Related:** REQ-005, REQ-015, REQ-017

**Context:** The Favorites page must show basic details (title, poster, release date), and favorites must survive a reload.

**Options:**
- **Store movie summaries:** the Favorites page renders straight from the store, but the stored copy can go stale.
- **Store IDs only:** the smallest possible storage, but the Favorites page needs one details request per movie, each with its own loading and error state.

**Decision:** Store `MovieSummary` objects (`id`, `title`, `posterUrl`, `releaseDate`), not just IDs.

**Why:** The Favorites page renders straight from the store, with no extra requests and no loading or error state per item. The stored copy can go stale, which doesn't matter with static mock data.

---

## D-004: Paginated response envelope from the start

**Status:** Accepted
**Related:** REQ-006, REQ-028

**Context:** Pagination (REQ-028) is a booster. If search first returns a plain `MovieSummary[]`, adding pagination later changes the API's return type and every consumer of it (API function, composable, view, tests).

**Options:**
- **Plain array now, envelope later:** the simplest code today, but a breaking change across layers if pagination is built.
- **Envelope now:** `searchMovies` returns `Paginated<MovieSummary>` (`{ items, total, page, pageSize }`) from Phase 3, with one large page until pagination is built.

**Decision:** Return the envelope from Phase 3.

**Why:** It costs a few lines now and turns the pagination booster into a UI-only change (page size and Previous/Next controls). It is also the shape a real search API would have.

---

## D-005: Search state in the URL is core scope

**Status:** Accepted
**Related:** REQ-008, REQ-021, REQ-032

**Context:** REQ-032 (query and page in the URL) is listed as a booster. It decides where the search query lives: a local ref, or `route.query`. That is the core of `useMovieSearch`.

**Options:**
- **Local ref now, URL later:** Phase 6 is slightly simpler, but `useMovieSearch` and its tests have to be restructured when the booster is added.
- **URL as the source of truth from Phase 6:** the debounced query is written to `route.query` with `router.replace`, and the search reacts to `route.query`.

**Decision:** Build URL state as part of Phase 6, with only the query (`?q=`). The page number (`?page=`) is added together with pagination (#15), so the URL never carries a parameter that does nothing.

**Why:** The extra work is small when done first and expensive later. Reload, back and shareable links also make the search feel finished, which matters to reviewers. REQ-032 stays a Booster in `requirements.md` because the brief lists it as optional.

---

## D-006: Search filters: API shape and behaviour

**Status:** Accepted
**Related:** REQ-008, REQ-029, REQ-032

**Context:** The filters booster (#16) adds genre, release year range and minimum rating to the search. It affects the API's signature, where the list of genres comes from, and what an empty search box means.

**Options:**
- **API signature:** more positional arguments (`searchMovies(query, page, signal, filters)`), or one params object.
- **Genre list:** hard-coded in the UI, derived from the mock data in the UI, or served by the API.
- **Empty search box:** always idle, or idle only when no filter is set either.

**Decision:**
- `searchMovies({ query, page, genres, yearFrom, yearTo, minRating }, signal)` takes one params object; unset filters are not sent.
- A new `GET /genres` endpoint serves the dataset's genre list (`MOVIE_GENRES`), sorted, loaded by `useGenres`.
- Filters work on their own: with no title but at least one filter, the search runs (an empty query matches every title). Only no title and no filters is idle.
- Filters are kept in the URL next to `q` (`genre` repeated, `yearFrom`, `yearTo`, `minRating`) and, like typing, are debounced and written with `router.replace`; a change resets the page to 1.

**Why:** A params object scales to more filters without argument-order mistakes and matches how a real search API is called. The UI may not import mock data (`.claude/rules/api.md`), and a hard-coded list would drift from the data; an endpoint keeps one source of truth. Browsing by filters alone ("horror from the 1980s") is a natural use of filters. Keeping filters in the URL extends D-005, so shared links and reloads restore them too.

---

## D-007: Internationalisation with vue-i18n and a header language switcher

**Status:** Accepted
**Related:** REQ-031, REQ-034

**Context:** The brief lists internationalisation as a booster (REQ-031): the UI in English and German, switchable by the user. It needs a translation library (a new dependency) and a way to choose the language.

**Options:**
- **Library:** vue-i18n, or a small hand-written dictionary with a `t()` helper.
- **Switcher:** onyx's `OnyxLanguageMenuItem` (built for its user menu: a menu item that opens a selection dialog), a select field, a single toggle button, or a dropdown menu in the nav bar.

**Decision:**
- Use **vue-i18n** (Composition API mode) with `en-US` and `de-DE` locale files; the English file defines the message schema and the German file is type-checked against it.
- Share one locale between vue-i18n and sit-onyx (`createOnyx({ i18n: { locale } })`), so onyx's built-in texts switch too; `<html lang>` follows the locale.
- Start with the saved choice, otherwise the browser's preferred language (`detectLocale`), otherwise English.
- Add a **dropdown in the nav bar's context area** (`OnyxFlyoutMenu` with `OnyxMenuItem`s): the button shows the current language, the menu lists every language in its own name ("English", "Deutsch", each with a matching `lang` attribute) and checks the current one. The choice is saved in `localStorage` (`movie-explorer:locale`), failure-safe like favorites.

**Why:** vue-i18n is the standard Vue solution: pluralisation, interpolation, typed message keys and the integration point sit-onyx expects; a hand-written dictionary would re-implement these. A dropdown shows which language is active and which are available, and scales to more languages without a redesign; a toggle only hints at the other language. `OnyxFlyoutMenu` is onyx's own nav bar menu, so keyboard handling and styling come built in; `OnyxLanguageMenuItem` assumes a user menu the app doesn't have and adds a dialog step. Language names in their own language are the usual pattern, so a user who doesn't read the current language still finds theirs.

---

<!-- Template

## D-00X: Title

**Status:** Proposed
**Related:** REQ-xxx

**Context:** Why a decision is needed.

**Options:** The alternatives considered.

**Decision:** What was chosen.

**Why:** The reasoning and trade-offs.

-->
