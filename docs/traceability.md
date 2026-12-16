# Traceability Matrix

Maps each requirement in [requirements.md](./requirements.md) to the code that implements it and the tests that verify it. This is the single source of truth for requirement status: update it as features land and use it as the checklist before submitting. Other docs link here instead of repeating status.

**Status:** ⏳ Not started · 🟡 In progress / partial · ✅ Done · ⛔ Won't do (explain in Notes)

## Blockers

| ID | Requirement | Implemented in | Tested in | Status | Notes |
|---|---|---|---|---|---|
| REQ-001 | Vue 3 + TypeScript | `package.json`, `tsconfig.app.json` (strict) | `npm run type-check` (CI) | ✅ | |
| REQ-002 | `<script setup lang="ts">` | `src/App.vue`, `src/views/HomeView.vue` | — | 🟡 | Applies to every new component; re-checked in Phase 10 |
| REQ-003 | Reusable composables | — | — | ⏳ | |
| REQ-004 | Vue Router (Home / Details / Favorites) | — | — | ⏳ | |
| REQ-005 | Pinia favorites store | — | — | ⏳ | |
| REQ-006 | Simulated movie API | — | — | ⏳ | |
| REQ-007 | README (run, test, lint, deps) | — | — | ⏳ | |

## Core

| ID | Requirement | Implemented in | Tested in | Status | Notes |
|---|---|---|---|---|---|
| REQ-008 | Search by title | — | — | ⏳ | |
| REQ-009 | Results: title, poster, release date | — | — | ⏳ | |
| REQ-010 | Card → details navigation | — | — | ⏳ | |
| REQ-011 | Details: plot, cast, director, year, genres | — | — | ⏳ | |
| REQ-012 | Loading indicators | — | — | ⏳ | |
| REQ-013 | User-friendly error messages | — | — | ⏳ | |
| REQ-014 | Add / remove favorites | — | — | ⏳ | |
| REQ-015 | Favorites page | — | — | ⏳ | |
| REQ-016 | Favorites empty state | — | — | ⏳ | |
| REQ-017 | localStorage persistence | — | — | ⏳ | |
| REQ-018 | Invalid movie ID handling | — | — | ⏳ | |
| REQ-019 | Computed properties | — | — | ⏳ | |
| REQ-020 | Route lazy loading | — | — | ⏳ | |
| REQ-021 | Debounced search | — | — | ⏳ | |
| REQ-022 | Simulated latency | — | — | ⏳ | |
| REQ-023 | Simulated failures | — | — | ⏳ | Query or movie ID `error` triggers a server error (Phase 3) |
| REQ-024 | Clean, modular, documented code | — | — | ⏳ | |
| REQ-025 | Linting / formatting | `eslint.config.ts`, `.oxlintrc.json`, `.prettierrc.json` | `npm run lint`, `format:check` (CI) | ✅ | |

## Boosters

| ID | Requirement | Implemented in | Tested in | Status | Notes |
|---|---|---|---|---|---|
| REQ-026 | Axios | — | — | ⏳ | Phase 3, via axios-mock-adapter (D-001) |
| REQ-027 | sit-onyx + icons | `src/main.ts`, `src/views/HomeView.vue` | `src/__tests__/App.spec.ts` | 🟡 | Set up in Phase 1 (D-002); used by every feature phase |
| REQ-028 | Pagination | — | — | ⏳ | API envelope from Phase 3 (D-004) |
| REQ-029 | Advanced filters | — | — | ⏳ | |
| REQ-030 | Vitest + test-utils tests | — | — | ⏳ | |
| REQ-031 | vue-i18n | — | — | ⏳ | |
| REQ-032 | Search state in URL | — | — | ⏳ | Core scope, Phase 6 (D-005) |
| REQ-033 | Cross-tab favorites sync | — | — | ⏳ | |
| REQ-034 | Basic accessibility | — | — | ⏳ | Built into each component; audited in Phase 10 |
