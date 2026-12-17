import { computed, toValue, watch } from 'vue'
import type { MaybeRefOrGetter } from 'vue'

import { getMovieById } from '@/api/movieApi'
import { useAsync } from './useAsync'

/**
 * Loads one movie's details by ID through `useAsync`, and loads again whenever the ID
 * changes (e.g. navigating from one details page to another, which reuses the component).
 *
 * `isNotFound` is true when no movie has this ID, so the page can show a "not found" state
 * instead of a generic error with a Retry button that could never succeed.
 */
export function useMovieDetails(id: MaybeRefOrGetter<string>) {
  const {
    data: movie,
    loading,
    error,
    execute,
    retry,
  } = useAsync((signal, movieId: string) => getMovieById(movieId, signal))

  watch(
    () => toValue(id),
    (movieId) => void execute(movieId),
    { immediate: true },
  )

  const isNotFound = computed(() => error.value?.kind === 'notFound')
  /** Release year, e.g. `2010`, taken from the ISO `releaseDate`. */
  const releaseYear = computed(() =>
    movie.value ? Number(movie.value.releaseDate.slice(0, 4)) : null,
  )

  return { movie, loading, error, retry, isNotFound, releaseYear }
}
