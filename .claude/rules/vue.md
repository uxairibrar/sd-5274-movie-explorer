---
paths:
  - "src/**/*.vue"
---

# Vue component rules

- `<script setup lang="ts">` only. No Options API, no `any`.
- Type props and emits with `defineProps<{...}>()` and `defineEmits<{...}>()`; use `withDefaults` for defaults.
- **Use onyx first:** use sit-onyx components and `@sit-onyx/icons` before writing custom UI. Custom (scoped) styles only for layout, using onyx CSS variables (`--onyx-density-*`, `--onyx-color-*`) rather than hard-coded values.
- Views compose components and call composables or the store. They don't call `src/api/` directly and contain no business logic.
- Components are presentational: data in through props, actions out through emits.
- Use `computed` for derived values; keep template expressions simple.
- Never use `v-html`.
- Navigation uses `RouterLink`, `router.push` or onyx link components (the router is wired into onyx), never plain `<a href>` for internal routes.
- Every async view handles all of its states: loading, error (with retry), empty and success.
- Accessibility: images have meaningful `alt` text; interactive elements are buttons or links (not clickable `div`s); icon-only buttons have an accessible label; headings follow the page hierarchy.
- File names: components `PascalCase.vue`; route views end in `View.vue`.
