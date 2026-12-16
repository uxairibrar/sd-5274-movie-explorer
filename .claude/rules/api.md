---
paths:
  - "src/api/**"
---

# API rules

- All requests go through the shared Axios instance in `src/api/client.ts`.
- Keep the mock (`src/api/mock/`) separate from the API functions (`src/api/movieApi.ts`). The UI imports only from `movieApi.ts`.
- Views, components and composables never import mock movie data directly.
- API functions return typed responses (`MovieSummary`, `MovieDetails`, `Paginated<T>`) and accept an optional `AbortSignal`.
- Map every failure to the shared `AppError` type with a user-friendly message; never expose raw Axios errors.
- The mock simulates latency and never fails randomly by default (failure rate 0%). Errors are triggered deterministically with the query or movie ID `error`; unknown IDs return 404.
- Keep the mock's request and response contract the same as a real API would have, independent of how the UI uses it.
