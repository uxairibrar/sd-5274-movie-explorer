---
paths:
  - "src/**/__tests__/**"
---

# Testing rules

- Tests live in a `__tests__/` folder next to the code they test and are named `<Name>.spec.ts`.
- Use Vitest and `@vue/test-utils`. The global setup (`src/__tests__/setup.ts`) already registers the onyx plugin, so don't register it again.
- If a component uses routing, pass the app router (or a test router) through `global.plugins`, then `await router.isReady()`.
- The mock API runs with **0 latency** in tests. Trigger errors deterministically with the query or movie ID `error`, never with a random failure rate.
- Use fake timers (`vi.useFakeTimers()`) for debounce and other timing; restore them after each test.
- Mock `localStorage` behaviour explicitly when testing persistence, including a throwing `getItem` and `setItem`.
- Test behaviour the user sees or the public API of a composable or store, not internal implementation details.
- Find elements by text, role or a stable selector; avoid relying on onyx's internal class names except to check that an onyx component rendered.
- No snapshot tests.
- Each test is independent: create a fresh Pinia (`setActivePinia(createPinia())`) and reset the router state where needed.
