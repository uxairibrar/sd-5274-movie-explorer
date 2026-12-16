# Decisions

Short records of the main design choices: what was decided and why. Each entry links to the requirements it affects ([requirements.md](./requirements.md)).

**Status:** `Proposed` (still open) · `Accepted` · `Superseded by D-xxx`

---

## D-001: Mock API approach

**Status:** Proposed
**Related:** REQ-006, REQ-022, REQ-023, REQ-026

**Context:** The spec allows either `setTimeout`-based functions or `axios-mock-adapter`.

**Options:**
- **axios-mock-adapter:** the API layer is shaped like real HTTP (status codes, interceptors, errors), and moving to a real backend only means removing the mock. Adds Axios as a dependency.
- **`setTimeout` promises:** no dependencies and very simple, but it doesn't look like real HTTP, and swapping in a real API later means rewriting the API layer.

**Decision:** _TBD_ (leaning towards axios-mock-adapter)

**Why:** _TBD_

---

## D-002: UI library

**Status:** Proposed
**Related:** REQ-027, REQ-034

**Context:** The spec suggests sit-onyx + @sit-onyx/icons (the company's internal design system), plain SCSS, or another UI library.

**Options:**
- **sit-onyx:** matches the reviewers' own stack and comes with accessible components, at the cost of time spent learning its API.
- **Plain SCSS:** full control, but more UI code to write and maintain.

**Decision:** _TBD_

**Why:** _TBD_

---

## D-003: Shape of stored favorites

**Status:** Proposed
**Related:** REQ-005, REQ-015, REQ-017

**Context:** The Favorites page must show basic details (title, poster, release date), and favorites must survive a reload.

**Options:**
- **Store movie summaries** (`id`, `title`, `poster`, `releaseDate`): the Favorites page renders right away and works offline, with no extra API calls. The stored data can go stale, which is acceptable for mock data.
- **Store IDs only:** the smallest possible storage, but the Favorites page needs N detail requests and needs loading and error states for each.

**Decision:** _TBD_ (leaning towards summaries)

**Why:** _TBD_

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
