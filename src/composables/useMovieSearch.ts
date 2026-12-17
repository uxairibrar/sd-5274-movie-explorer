import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import type { LocationQuery, LocationQueryRaw, LocationQueryValue } from 'vue-router'

import { searchMovies } from '@/api/movieApi'
import { NO_FILTERS } from '@/types/movie'
import type { MovieFilters } from '@/types/movie'
import { useAsync } from './useAsync'
import { useDebounce } from './useDebounce'

type QueryParam = LocationQueryValue | LocationQueryValue[] | undefined

/** Filters as they may arrive from read-only state (e.g. the debounced copy). */
type FiltersInput = Readonly<Omit<MovieFilters, 'genres'>> & { readonly genres: readonly string[] }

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

/** Reads a query parameter as a finite number, or `null` when missing or invalid. */
function readNumber(value: QueryParam): number | null {
  const text = readString(value)
  const number = Number(text)
  return text !== '' && Number.isFinite(number) ? number : null
}

/** Puts filters in a canonical form: genres unique and sorted, year range in the right order. */
function normalizeFilters(filters: FiltersInput): MovieFilters {
  const genres = [...new Set(filters.genres.filter((genre) => genre.trim() !== ''))].sort()
  let { yearFrom, yearTo } = filters
  if (yearFrom !== null && yearTo !== null && yearFrom > yearTo)
    [yearFrom, yearTo] = [yearTo, yearFrom]
  return { genres, yearFrom, yearTo, minRating: filters.minRating }
}

/** Reads the filters from the URL (`?genre=…&genre=…&yearFrom=…&yearTo=…&minRating=…`). */
function readFilters(query: LocationQuery): MovieFilters {
  const genres = [query.genre ?? []].flat().filter((genre): genre is string => !!genre)
  return normalizeFilters({
    genres,
    yearFrom: readNumber(query.yearFrom),
    yearTo: readNumber(query.yearTo),
    minRating: readNumber(query.minRating),
  })
}

/** A stable string for comparing filters by value. */
function filtersKey(filters: FiltersInput): string {
  return JSON.stringify(normalizeFilters(filters))
}

/**
 * Paginated, filterable movie search whose source of truth is the URL
 * (`/?q=…&page=…&genre=…&yearFrom=…&yearTo=…&minRating=…`, D-005), so reload, back/forward
 * and shared links restore the same search, filters and page.
 *
 * - Typing updates `query` and changing a filter updates `filters`; once input pauses, the
 *   values are written to the URL with `router.replace` (no history entry per change) and the
 *   page goes back to 1.
 * - `setPage` writes `?page=` with `router.push`, so the browser's Back button returns to the
 *   previous page. Page 1 is left out of the URL.
 * - Every change in the URL runs the search through `useAsync`, so outdated responses are ignored.
 * - Without a title and without filters, no request is sent and results are cleared (idle).
 *   Filters alone are enough to search (e.g. all horror movies from the 1980s).
 * - An invalid page (`?page=abc`) is removed from the URL; a page beyond the last one jumps to
 *   the last page.
 *
 * Must be called from a component's `setup`, as it uses the current route.
 */
export function useMovieSearch() {
  const route = useRoute()
  const router = useRouter()

  /** The title search the results belong to, as it is in the URL. */
  const searchedQuery = computed(() => readString(route.query.q))
  /** The requested page, as it is in the URL (1-based). */
  const page = computed(() => readPage(route.query.page))
  /** The filters the results belong to, as they are in the URL. */
  const appliedFilters = computed(() => readFilters(route.query))
  const appliedFiltersKey = computed(() => filtersKey(appliedFilters.value))

  /** What is in the search box; may run ahead of the URL while typing. */
  const query = ref(searchedQuery.value)
  /** What is selected in the filter controls; may run ahead of the URL while changing. */
  const filters = ref<MovieFilters>(appliedFilters.value)
  const debouncedQuery = useDebounce(query)
  const debouncedFilters = useDebounce(filters)

  const { data, loading, error, execute, retry, reset } = useAsync(
    (signal, searchTerm: string, pageNumber: number, searchFilters: MovieFilters) =>
      searchMovies({ query: searchTerm, page: pageNumber, ...searchFilters }, signal),
  )

  /** Builds the next URL query from the current one; `undefined`/empty values are removed. */
  function urlWith(changes: { q?: string; page?: number; filters?: FiltersInput }) {
    const next: LocationQueryRaw = { ...route.query }
    if (changes.q !== undefined) next.q = changes.q || undefined
    if (changes.page !== undefined) next.page = changes.page > 1 ? String(changes.page) : undefined
    if (changes.filters) {
      const { genres, yearFrom, yearTo, minRating } = normalizeFilters(changes.filters)
      next.genre = genres.length > 0 ? genres : undefined
      next.yearFrom = yearFrom === null ? undefined : String(yearFrom)
      next.yearTo = yearTo === null ? undefined : String(yearTo)
      next.minRating = minRating === null ? undefined : String(minRating)
    }
    return { query: next }
  }

  /** Goes to another results page; adds a history entry. */
  function setPage(pageNumber: number): void {
    if (pageNumber === page.value) return
    void router.push(urlWith({ page: pageNumber }))
  }

  /** Removes every filter (the title search stays). */
  function clearFilters(): void {
    filters.value = { ...NO_FILTERS, genres: [] }
  }

  // Box → URL, once typing pauses. A new search starts at page 1.
  watch(debouncedQuery, (value) => {
    const searchTerm = value.trim()
    if (searchTerm === searchedQuery.value) return
    void router.replace(urlWith({ q: searchTerm, page: 1 }))
  })

  // Filter controls → URL, once changes pause. New filters start at page 1.
  watch(debouncedFilters, (value) => {
    if (filtersKey(value) === appliedFiltersKey.value) return
    void router.replace(urlWith({ filters: value, page: 1 }))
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

  /** Whether any filter is set in the URL. */
  const hasFilters = computed(() => appliedFiltersKey.value !== filtersKey(NO_FILTERS))

  // URL → controls and search, for typing, filtering, navigation and paging.
  watch(
    [searchedQuery, page, appliedFiltersKey],
    ([searchTerm, pageNumber, key]) => {
      if (searchTerm !== query.value.trim()) query.value = searchTerm
      if (key !== filtersKey(filters.value)) filters.value = appliedFilters.value
      if (searchTerm || hasFilters.value) void execute(searchTerm, pageNumber, appliedFilters.value)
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
  const isIdle = computed(() => searchedQuery.value === '' && !hasFilters.value)

  // A page beyond the last one (e.g. an old link) jumps to the last page instead of showing nothing.
  watch(data, (result) => {
    if (result && result.items.length === 0 && result.total > 0 && page.value > 1) {
      void router.replace(urlWith({ page: pageCount.value }))
    }
  })

  return {
    query,
    searchedQuery,
    filters,
    hasFilters,
    clearFilters,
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
