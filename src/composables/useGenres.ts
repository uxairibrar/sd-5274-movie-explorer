import { computed } from 'vue'

import { getGenres } from '@/api/movieApi'
import { useAsync } from './useAsync'

/**
 * Loads the list of genres for the genre filter once, through `useAsync`.
 * `genres` is empty while loading or after a failure; `retry` loads it again.
 */
export function useGenres() {
  const { data, loading, error, execute, retry } = useAsync((signal) => getGenres(signal))
  void execute()

  const genres = computed(() => data.value ?? [])

  return { genres, loading, error, retry }
}
