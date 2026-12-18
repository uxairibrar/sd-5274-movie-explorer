# Roadmap

Planned work, grouped into milestones. Each phase of the [implementation plan](./implementation-plan.md) is one GitHub issue and one PR, and each booster has its own issue; milestones group them. This file tracks issue status; requirement status is tracked in [traceability.md](./traceability.md). Requirement IDs refer to [requirements.md](./requirements.md).

**Status:** ⏳ Planned · 🟡 In progress · ✅ Done

## M0 — Initial Project Setup

Repository foundation, documentation and workflow. No application code.

| Issue | Work item | Requirements | Status |
|---|---|---|---|
| #1 | Discovery and planning | — | ✅ |
| #2 | Initialize foundational project files and configurations | — | ✅ |

## M1 — Application Foundation

A running, empty Vue app with tooling, CI, the mock API and routing in place.

| Issue | Phase | Work item | Requirements | Status |
|---|---|---|---|---|
| #4 | 1 | Initialize the Vue application with sit-onyx and CI | REQ-001, REQ-002, REQ-025, REQ-027 | ✅ |
| #5 | 2 | Domain types and mock movie dataset | REQ-006 | ✅ |
| #6 | 3 | API layer and mock API (latency, failures) | REQ-006, REQ-022, REQ-023, REQ-026 | ✅ |
| #7 | 4 | Layout, routing and lazy-loaded views | REQ-004, REQ-020 | ✅ |

## M2 — Core Features

| Issue | Phase | Work item | Requirements | Status |
|---|---|---|---|---|
| #8 | 5 | Shared async state and feedback components | REQ-003, REQ-012, REQ-013 | ✅ |
| #9 | 6 | Movie search with URL state (D-005) | REQ-008, REQ-009, REQ-019, REQ-021, REQ-032 | ✅ |
| #10 | 7 | Movie details and invalid ID handling | REQ-010, REQ-011, REQ-018 | ✅ |
| #11 | 8 | Favorites store with localStorage persistence | REQ-005, REQ-017, REQ-019 | ✅ |
| #12 | 9 | Favorites UI | REQ-014, REQ-015, REQ-016 | ✅ |

## M3 — Quality and Delivery

| Issue | Phase | Work item | Requirements | Status |
|---|---|---|---|---|
| #13 | 10 | Quality audit: tests and accessibility | REQ-030, REQ-034 | ⏳ |
| #14 | 11 | Documentation and delivery check | REQ-007, REQ-024 | ⏳ |

## M4 — Boosters (optional)

In this order if time allows. Each booster updates the README, traceability and this file; after the last one, repeat the delivery check from #14.

| Issue | Phase | Work item | Requirements | Status |
|---|---|---|---|---|
| #15 | 12 | Pagination of search results (API envelope ready, D-004) | REQ-028 | ✅ |
| #16 | 12 | Advanced search filters | REQ-029 | ✅ |
| #17 | 12 | Internationalisation with vue-i18n | REQ-031 | ✅ |
| #18 | 12 | Cross-tab favorites sync | REQ-033 | ✅ |
| #37 | 12 | Sidebar layout for navigation, search and filters (D-008) | REQ-004, REQ-008, REQ-015, REQ-029, REQ-034 | ✅ |

> sit-onyx (REQ-027) is part of M1 (D-002) and search state in the URL (REQ-032) is part of M2 (D-005). Both stay Boosters in [requirements.md](./requirements.md) because the brief makes them optional.

How each item is built: [implementation-plan.md](./implementation-plan.md).
