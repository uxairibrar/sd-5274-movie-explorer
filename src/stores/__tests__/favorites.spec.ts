import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import { nextTick } from 'vue'

import type { MovieDetails, MovieSummary } from '@/types/movie'
import { useFavoritesStore } from '../favorites'
import { FAVORITES_STORAGE_KEY } from '../favoritesStorage'

const inception: MovieSummary = {
  id: 'inception-2010',
  title: 'Inception',
  releaseDate: '2010-07-16',
  posterUrl: '/posters/inception-2010.svg',
}
const alien: MovieSummary = {
  id: 'alien-1979',
  title: 'Alien',
  releaseDate: '1979-05-25',
  posterUrl: '/posters/alien-1979.svg',
}

function saved(): unknown {
  const raw = localStorage.getItem(FAVORITES_STORAGE_KEY)
  return raw === null ? null : JSON.parse(raw)
}

describe('favorites store', () => {
  beforeEach(() => {
    localStorage.clear()
    setActivePinia(createPinia())
    vi.spyOn(console, 'warn').mockImplementation(() => {})
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('starts empty when nothing is saved', () => {
    const store = useFavoritesStore()

    expect(store.favorites).toEqual([])
    expect(store.count).toBe(0)
  })

  it('adds a favorite', () => {
    const store = useFavoritesStore()

    store.addFavorite(inception)

    expect(store.favorites).toEqual([inception])
    expect(store.count).toBe(1)
    expect(store.isFavorite('inception-2010')).toBe(true)
    expect(store.isFavorite('alien-1979')).toBe(false)
  })

  it('never adds the same movie twice', () => {
    const store = useFavoritesStore()

    store.addFavorite(inception)
    store.addFavorite({ ...inception })

    expect(store.count).toBe(1)
  })

  it('stores only the summary fields when given full details (D-003)', () => {
    const store = useFavoritesStore()
    const details: MovieDetails = {
      ...inception,
      plot: 'A thief…',
      director: 'Christopher Nolan',
      cast: ['Leonardo DiCaprio'],
      genres: ['Action'],
      rating: 8.8,
    }

    store.addFavorite(details)

    expect(store.favorites).toEqual([inception])
  })

  it('removes a favorite and ignores unknown IDs', () => {
    const store = useFavoritesStore()
    store.addFavorite(inception)
    store.addFavorite(alien)

    store.removeFavorite('inception-2010')
    store.removeFavorite('does-not-exist')

    expect(store.favorites).toEqual([alien])
    expect(store.isFavorite('inception-2010')).toBe(false)
  })

  it('toggles a favorite on and off', () => {
    const store = useFavoritesStore()

    store.toggleFavorite(inception)
    expect(store.isFavorite('inception-2010')).toBe(true)

    store.toggleFavorite(inception)
    expect(store.isFavorite('inception-2010')).toBe(false)
    expect(store.count).toBe(0)
  })

  it('saves to localStorage after every change', async () => {
    const store = useFavoritesStore()

    store.addFavorite(inception)
    await nextTick()
    expect(saved()).toEqual([inception])

    store.addFavorite(alien)
    await nextTick()
    expect(saved()).toEqual([inception, alien])

    store.removeFavorite('inception-2010')
    await nextTick()
    expect(saved()).toEqual([alien])
  })

  it('restores saved favorites when it is created, e.g. after a reload', async () => {
    useFavoritesStore().addFavorite(inception)
    await nextTick()

    setActivePinia(createPinia())
    const reloaded = useFavoritesStore()

    expect(reloaded.favorites).toEqual([inception])
    expect(reloaded.isFavorite('inception-2010')).toBe(true)
  })

  it('starts empty when the saved data is corrupted', () => {
    localStorage.setItem(FAVORITES_STORAGE_KEY, '{not json')

    expect(useFavoritesStore().favorites).toEqual([])
  })

  it('starts empty and keeps working when reading localStorage throws', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new DOMException('Blocked', 'SecurityError')
    })
    const store = useFavoritesStore()

    store.addFavorite(inception)

    expect(store.favorites).toEqual([inception])
  })

  it('keeps working in memory when saving throws', async () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new DOMException('Full', 'QuotaExceededError')
    })
    const store = useFavoritesStore()

    store.addFavorite(inception)
    await nextTick()

    expect(store.favorites).toEqual([inception])
    expect(store.isFavorite('inception-2010')).toBe(true)
    expect(console.warn).toHaveBeenCalled()
  })
})
