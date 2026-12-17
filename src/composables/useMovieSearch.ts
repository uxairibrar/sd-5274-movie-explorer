import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import type { LocationQueryRaw, LocationQueryValue } from 'vue-router'

import { searchMovies } from '@/api/movieApi'
import { useAsync } from './useAsync'
import { useDebounce } from './useDebounce'

type QueryParam = LocationQueryValue | LocationQueryValue[] | undefined

/** Reads a query parameter as a trimmed string; a repeated parameter uses its first value. */
function readString(value: QueryParam): string {
  const first = Array.isArray(value) ? value[0] : value
  return (first ?? '').trim()
}

/** Reads `?page=` as a positive integer; anything else (missing, `0`, `abc`) means page 1. */
function readPage(value: QueryParam): number {
  const page = Number(readString(value))
  return Number.isInteger(page) && page > 0 ? page : 1
}

/**
 * Paginated movie search whose source of truth is the URL (`/?q=…&page=…`, D-005), so reload,
 * back/forward and shared links restore the same search and page.
 *
 * - Typing updates `query`; once typing pauses, the trimmed value is written to the URL with
 *   `router.replace` (no history entry per keystroke) and the page goes back to 1.
 * - `setPage` writes `?page=` with `router.push`, so the browser's Back button returns to the
 *   previous page. Page 1 is left out of the URL.
 * - Every change of `?q=` or `?page=` runs the search through `useAsync`, so outdated
 *   responses are ignored.
 * - An empty or whitespace-only query sends no request: `?q=` is removed and results are cleared.
 * - An invalid page (`?page=abc`) is removed from the URL; a page beyond the last one jumps to
 *   the last page.
 *
 * Must be called from a component's `setup`, as it uses the current route.
 */
export function useMovieSearch() {
  const route = useRoute()
  const router = useRouter()

  /** The search the results belong to, as it is in the URL. Empty means idle. */
  const searchedQuery = computed(() => readString(route.query.q))
  /** The requested page, as it is in the URL (1-based). */
  const page = computed(() => readPage(route.query.page))
  /** What is in the search box; may run ahead of the URL while typing. */
  const query = ref(searchedQuery.value)
  const debouncedQuery = useDebounce(query)

  const { data, loading, error, execute, retry, reset } = useAsync(
    (signal, searchTerm: string, pageNumber: number) =>
      searchMovies(searchTerm, pageNumber, signal),
  )

  /** Updates `q` and/or `page` in the URL, keeping other parameters. Page 1 is removed. */
  function urlWith(changes: { q?: string; page?: number }) {
    const next: LocationQueryRaw = { ...route.query }
    if (changes.q !== undefined) next.q = changes.q || undefined
    if (changes.page !== undefined) next.page = changes.page > 1 ? String(changes.page) : undefined
    return { query: next }
  }

  /** Goes to another results page; adds a history entry. */
  function setPage(pageNumber: number): void {
    if (pageNumber === page.value) return
    void router.push(urlWith({ page: pageNumber }))
  }

  // Box → URL, once typing pauses. A new search starts at page 1.
  watch(debouncedQuery, (value) => {
    const searchTerm = value.trim()
    if (searchTerm === searchedQuery.value) return
    void router.replace(urlWith({ q: searchTerm, page: 1 }))
  })

  // Clean up an invalid `?page=` (e.g. `abc`, `0`, `1`) so the URL matches what is shown.
  watch(
    () => route.query.page,
    (raw) => {
      if (raw !== undefined && readString(raw) !== String(page.value === 1 ? '' : page.value)) {
        void router.replace(urlWith({ page: page.value }))
      }
    },
    { immediate: true },
  )

  // URL → box and search, for typing as well as navigation and paging.
  watch(
    [searchedQuery, page],
    ([searchTerm, pageNumber]) => {
      if (searchTerm !== query.value.trim()) query.value = searchTerm
      if (searchTerm) void execute(searchTerm, pageNumber)
      else reset()
    },
    { immediate: true },
  )

  const results = computed(() => data.value?.items ?? [])
  const total = computed(() => data.value?.total ?? 0)
  const pageCount = computed(() =>
    data.value ? Math.max(1, Math.ceil(data.value.total / data.value.pageSize)) : 0,
  )
  /** 1-based positions of the first and last result shown, e.g. `{ start: 10, end: 18 }`. */
  const range = computed(() => {
    if (!data.value || results.value.length === 0) return { start: 0, end: 0 }
    const start = (data.value.page - 1) * data.value.pageSize + 1
    return { start, end: start + results.value.length - 1 }
  })
  const hasResults = computed(() => results.value.length > 0)
  const isIdle = computed(() => searchedQuery.value === '')

  // A page beyond the last one (e.g. an old link) jumps to the last page instead of showing nothing.
  watch(data, (result) => {
    if (result && result.items.length === 0 && result.total > 0 && page.value > 1) {
      void router.replace(urlWith({ page: pageCount.value }))
    }
  })

  return {
    query,
    searchedQuery,
    page,
    pageCount,
    setPage,
    results,
    total,
    range,
    loading,
    error,
    retry,
    hasResults,
    isIdle,
  }
}
