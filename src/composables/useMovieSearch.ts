import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import type { LocationQueryValue } from 'vue-router'

import { searchMovies } from '@/api/movieApi'
import { useAsync } from './useAsync'
import { useDebounce } from './useDebounce'

/** Reads `?q=` as a trimmed string; a repeated parameter uses its first value. */
function readQueryParam(value: LocationQueryValue | LocationQueryValue[] | undefined): string {
  const first = Array.isArray(value) ? value[0] : value
  return (first ?? '').trim()
}

/**
 * Movie search whose source of truth is the URL (`/?q=…`, D-005), so reload, back/forward
 * and shared links restore the same search.
 *
 * - Typing updates `query`; once typing pauses, the trimmed value is written to the URL with
 *   `router.replace` (no history entry per keystroke).
 * - Every change of `?q=` (typing, navigation, a pasted link) runs the search through `useAsync`,
 *   so outdated responses are ignored.
 * - An empty or whitespace-only query sends no request: `?q=` is removed and results are cleared.
 *
 * Must be called from a component's `setup`, as it uses the current route.
 */
export function useMovieSearch() {
  const route = useRoute()
  const router = useRouter()

  /** The search the results belong to, as it is in the URL. Empty means idle. */
  const searchedQuery = computed(() => readQueryParam(route.query.q))
  /** What is in the search box; may run ahead of the URL while typing. */
  const query = ref(searchedQuery.value)
  const debouncedQuery = useDebounce(query)

  const { data, loading, error, execute, retry, reset } = useAsync((signal, searchTerm: string) =>
    searchMovies(searchTerm, 1, signal),
  )

  // Box → URL, once typing pauses.
  watch(debouncedQuery, (value) => {
    const searchTerm = value.trim()
    if (searchTerm === searchedQuery.value) return
    void router.replace({ query: { ...route.query, q: searchTerm || undefined } })
  })

  // URL → box and search, for typing as well as navigation.
  watch(
    searchedQuery,
    (searchTerm) => {
      if (searchTerm !== query.value.trim()) query.value = searchTerm
      if (searchTerm) void execute(searchTerm)
      else reset()
    },
    { immediate: true },
  )

  const results = computed(() => data.value?.items ?? [])
  const total = computed(() => data.value?.total ?? 0)
  const hasResults = computed(() => results.value.length > 0)
  const isIdle = computed(() => searchedQuery.value === '')

  return { query, searchedQuery, results, total, loading, error, retry, hasResults, isIdle }
}
