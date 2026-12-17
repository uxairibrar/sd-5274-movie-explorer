import { beforeEach, describe, expect, it, vi } from 'vitest'
import { flushPromises } from '@vue/test-utils'
import { effectScope, ref } from 'vue'

import { getMovieById } from '@/api/movieApi'
import { useMovieDetails } from '../useMovieDetails'

// The real API with the mock backend (0 ms latency in tests), wrapped so requests can be counted.
vi.mock('@/api/movieApi', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/api/movieApi')>()
  return { ...actual, getMovieById: vi.fn<typeof actual.getMovieById>(actual.getMovieById) }
})

/** Runs `useMovieDetails` in an effect scope, like a component would, and waits for the response. */
async function setup(initialId: string) {
  const id = ref(initialId)
  const scope = effectScope()
  const details = scope.run(() => useMovieDetails(id))!
  await flushPromises()
  return { ...details, id, scope }
}

describe('useMovieDetails', () => {
  beforeEach(() => {
    vi.mocked(getMovieById).mockClear()
  })

  it('loads the movie for the ID', async () => {
    const { movie, loading, error } = await setup('inception-2010')

    expect(movie.value?.title).toBe('Inception')
    expect(movie.value?.director).toBe('Christopher Nolan')
    expect(loading.value).toBe(false)
    expect(error.value).toBeNull()
  })

  it('computes the release year from the release date', async () => {
    const { releaseYear } = await setup('inception-2010')

    expect(releaseYear.value).toBe(2010)
  })

  it('loads again when the ID changes', async () => {
    const { movie, id } = await setup('inception-2010')

    id.value = 'alien-1979'
    await flushPromises()

    expect(getMovieById).toHaveBeenCalledTimes(2)
    expect(getMovieById).toHaveBeenLastCalledWith('alien-1979', expect.any(AbortSignal))
    expect(movie.value?.title).toBe('Alien')
  })

  it('reports an unknown ID as not found', async () => {
    const { movie, error, isNotFound } = await setup('does-not-exist')

    expect(isNotFound.value).toBe(true)
    expect(error.value?.kind).toBe('notFound')
    expect(movie.value).toBeNull()
  })

  it('reports a server error, which is not "not found", and retries it', async () => {
    const { error, isNotFound, retry } = await setup('error')

    expect(error.value?.kind).toBe('server')
    expect(isNotFound.value).toBe(false)

    await retry()
    expect(getMovieById).toHaveBeenCalledTimes(2)
    expect(getMovieById).toHaveBeenLastCalledWith('error', expect.any(AbortSignal))
  })

  it('has no release year before a movie is loaded', async () => {
    const { releaseYear } = await setup('does-not-exist')

    expect(releaseYear.value).toBeNull()
  })
})
