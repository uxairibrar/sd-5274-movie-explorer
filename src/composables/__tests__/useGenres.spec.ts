import { describe, expect, it, vi } from 'vitest'
import { flushPromises } from '@vue/test-utils'
import { effectScope } from 'vue'

import { getGenres } from '@/api/movieApi'
import { AppError } from '@/api/errors'
import { useGenres } from '../useGenres'

// The real API with the mock backend, wrapped so a failure can be simulated once.
vi.mock('@/api/movieApi', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/api/movieApi')>()
  return { ...actual, getGenres: vi.fn<typeof actual.getGenres>(actual.getGenres) }
})

function setup() {
  return effectScope().run(() => useGenres())!
}

describe('useGenres', () => {
  it('loads the genres straight away', async () => {
    const { genres, loading } = setup()
    expect(loading.value).toBe(true)

    await flushPromises()

    expect(loading.value).toBe(false)
    expect(genres.value).toContain('Horror')
    expect(genres.value).toEqual([...genres.value].sort((a, b) => a.localeCompare(b)))
  })

  it('has an empty list and an error when loading fails, and can retry', async () => {
    vi.mocked(getGenres).mockRejectedValueOnce(new AppError('network'))
    const { genres, error, retry } = setup()
    await flushPromises()

    expect(genres.value).toEqual([])
    expect(error.value?.kind).toBe('network')

    await retry()
    expect(genres.value).toContain('Horror')
    expect(error.value).toBeNull()
  })
})
