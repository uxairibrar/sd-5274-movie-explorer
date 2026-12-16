---
paths:
  - "src/stores/**"
---

# State management rules

- Pinia stores use the setup syntax (`defineStore('id', () => { ... })`).
- Derived state uses `computed`; state changes only through store actions.
- Only global, cross-page state belongs in a store (the favorites list). Page-specific or temporary UI state stays in composables or components.
- Favorites are stored as `MovieSummary` objects (D-003) and never contain duplicates.
- Keep `localStorage` access in a separate module (`favoritesStorage.ts`), not inside the store.
- Validate persisted data before restoring it; discard anything invalid.
- Storage failures (read or write) must not break the app: keep working in memory and log a warning.
