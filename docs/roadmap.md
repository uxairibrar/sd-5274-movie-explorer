# Roadmap

Planned work, grouped into milestones. Each work item becomes a GitHub issue; add the issue number once it exists. Requirement IDs refer to [requirements.md](./requirements.md).

**Status:** ⏳ Planned · 🟡 In progress · ✅ Done

## M0 — Initial Project Setup

Repository foundation, documentation and workflow. No application code.

| Issue | Work item | Requirements | Status |
|---|---|---|---|
| #1 | Discovery and planning | — | ✅ |
| #2 | Initialize foundational project files and configurations | — | 🟡 |

## M1 — Application Foundation

A running, empty Vue app with tooling, the mock API and routing in place.

| Issue | Work item | Requirements | Status |
|---|---|---|---|
| — | Initialize the Vue application (Vite, TS, Router, Pinia, ESLint, Prettier, Vitest) | REQ-001, REQ-002, REQ-025 | ⏳ |
| — | Domain types and mock movie dataset | REQ-006 | ⏳ |
| — | Mock API layer with latency and failure simulation | REQ-006, REQ-022, REQ-023, REQ-026 | ⏳ |
| — | App layout, navigation and lazy-loaded routes (Home, Details, Favorites, NotFound) | REQ-004, REQ-020 | ⏳ |

> **Before initializing Vue:** commit M0 first. `npm create vue@latest .` in a non-empty folder offers to delete the existing files. Scaffold into a temporary folder and copy `src/`, the config files and `package.json` across instead.

## M2 — Core Features

| Issue | Work item | Requirements | Status |
|---|---|---|---|
| — | Movie search with debounced input and result grid | REQ-003, REQ-008, REQ-009, REQ-021 | ⏳ |
| — | Movie details page | REQ-010, REQ-011 | ⏳ |
| — | Shared loading and error states (with retry) | REQ-012, REQ-013 | ⏳ |
| — | Invalid movie ID and unknown route handling | REQ-018 | ⏳ |
| — | Favorites Pinia store with localStorage persistence | REQ-005, REQ-017, REQ-019 | ⏳ |
| — | Favorite toggle on the details page and cards | REQ-014 | ⏳ |
| — | Favorites page with empty state | REQ-015, REQ-016 | ⏳ |

## M3 — Quality and Delivery

| Issue | Work item | Requirements | Status |
|---|---|---|---|
| — | Unit and component tests (store, composables, key components) | REQ-030 | ⏳ |
| — | Accessibility pass | REQ-034 | ⏳ |
| — | Final README, architecture doc and traceability review | REQ-007, REQ-024 | ⏳ |

## M4 — Boosters (optional)

In this order if time allows.

| Issue | Work item | Requirements | Status |
|---|---|---|---|
| — | Search state in the URL | REQ-032 | ⏳ |
| — | Pagination of search results | REQ-028 | ⏳ |
| — | Advanced search filters | REQ-029 | ⏳ |
| — | Internationalisation with vue-i18n | REQ-031 | ⏳ |
| — | Cross-tab favorites sync | REQ-033 | ⏳ |
| — | sit-onyx design system integration | REQ-027 | ⏳ |

> If sit-onyx is adopted (D-002), it moves into M1 so the UI is built with it from the start.
