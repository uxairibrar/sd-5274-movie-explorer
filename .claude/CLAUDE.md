# CLAUDE.md

Guidance for Claude Code in this repository.

## Project

Movie Explorer: a Vue 3 + TypeScript app to search movies, view details and manage favorites, backed by a simulated (mock) API. It is a take-home assignment, so clean structure, documentation and traceability matter as much as the features.

**At the start of every session, read `.claude/HANDOVER.md`** (current state, next steps, decisions not yet in the docs). If it is missing, continue without it.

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

Design decisions are recorded in `docs/decisions.md` (D-001 to D-007) and the build order in `docs/implementation-plan.md`.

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

## Folder structure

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

## Engineering principles

- Follow the accepted decisions. If something needs to change, propose a new decision instead of deviating silently.
- Implement only what the current issue and phase ask for.
- Prefer simple code over early abstraction; reuse existing components and composables before creating new ones.
- Add no dependency without a reason in the issue or in `docs/decisions.md`.
- Don't modify unrelated files.
- Keep requirements, roadmap and traceability consistent with the code.

## TypeScript

- Strict mode; no `any`, no unsafe type assertions, no non-null assertions (`!`). Handle `undefined` from indexed access instead.
- Use `unknown` for untrusted data (API responses, `localStorage`) and narrow it before use.
- Shared domain types live in `src/types/`; don't duplicate them.
- Use `import type` for type-only imports; let TypeScript infer obvious types, but give public functions explicit return types.

## Architecture boundaries

- Only `src/api/` talks to the (mock) backend; views use composables or the store, never the API directly.
- Async composables return `{ data, loading, error, retry }` and ignore stale responses.
- Show user-friendly error messages, never raw errors.
- Add short doc comments to composables, store actions and API functions.

Path-specific rules load automatically from `.claude/rules/`: `vue.md` (components), `testing.md` (tests), `api.md` (API and mock), `stores.md` (Pinia).

## Working with the user

- Work in small steps. For multi-file work, show the planned files first and wait for a go-ahead before writing content.
- Don't change `docs/`, the implementation plan or GitHub issues unless asked. When the user states a decision, acknowledge it and ask before writing it anywhere.
- Don't commit, push, open PRs, switch branches, stash or delete files unless asked.
- When in doubt between options, give a short recommendation and ask instead of guessing.

## Git workflow

- Branch from `develop`: `feature|fix|chore/<issue>-<slug>`. PRs target `develop`.
- Commit messages: UPPERCASE type prefix (`FEAT`, `FIX`, `DOC`, `CHORE`, …) ending with `Refs #<issue>`; use `/getCommitMessage`.

## Definition of done

1. The issue's acceptance criteria are met.
2. Lint, type-check, tests and build pass.
3. `docs/traceability.md` is updated for the affected REQ-IDs.
4. New design choices are recorded in `docs/decisions.md`.

## Commands for Claude

- `/getCommitMessage`: drafts a commit message for the current changes.
- `/getBriefAudit`: audits the project against the brief and requirements.
- `/getHandover`: updates `.claude/HANDOVER.md` at the end of a session.
