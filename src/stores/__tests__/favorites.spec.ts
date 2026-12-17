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
    const before = useFavoritesStore()
    before.addFavorite(inception)
    await nextTick()
    before.$dispose()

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

  describe('sync across tabs', () => {
    /** Simulates another tab writing `newValue` (the browser fires this event only in other tabs). */
    function otherTabWrites(newValue: string | null, key: string | null = FAVORITES_STORAGE_KEY) {
      window.dispatchEvent(
        new StorageEvent('storage', { key, newValue, storageArea: localStorage }),
      )
    }

    it('applies favorites changed in another tab', () => {
      const store = useFavoritesStore()

      otherTabWrites(JSON.stringify([inception, alien]))

      expect(store.favorites).toEqual([inception, alien])
      expect(store.isFavorite('alien-1979')).toBe(true)
      expect(store.count).toBe(2)
    })

    it('does not save a list received from another tab back to storage', async () => {
      const store = useFavoritesStore()
      const setItem = vi.spyOn(Storage.prototype, 'setItem')

      otherTabWrites(JSON.stringify([inception]))
      await nextTick()

      expect(store.favorites).toEqual([inception])
      expect(setItem).not.toHaveBeenCalled()
    })

    it('still saves local changes made after a sync', async () => {
      const store = useFavoritesStore()
      otherTabWrites(JSON.stringify([inception]))
      await nextTick()

      store.addFavorite(alien)
      await nextTick()

      expect(saved()).toEqual([inception, alien])
    })

    it('ignores data from another tab that is not a list, keeping the current favorites', () => {
      const store = useFavoritesStore()
      store.addFavorite(inception)

      otherTabWrites('{not json')
      otherTabWrites('{"id":"x"}')

      expect(store.favorites).toEqual([inception])
    })

    it('drops invalid entries from another tab, as on load', () => {
      const store = useFavoritesStore()

      otherTabWrites(JSON.stringify([alien, { id: 'broken' }, alien]))

      expect(store.favorites).toEqual([alien])
    })

    it('empties the list when another tab removes the key or clears the storage', () => {
      const store = useFavoritesStore()
      store.addFavorite(inception)
      otherTabWrites(null)
      expect(store.favorites).toEqual([])

      store.addFavorite(alien)
      otherTabWrites(null, null)
      expect(store.favorites).toEqual([])
    })

    it('ignores changes to other storage keys', () => {
      const store = useFavoritesStore()

      otherTabWrites(JSON.stringify([inception]), 'some-other-key')

      expect(store.favorites).toEqual([])
    })

    it('stops listening when the store is disposed', () => {
      const removeEventListener = vi.spyOn(window, 'removeEventListener')
      const store = useFavoritesStore()

      store.$dispose()
      otherTabWrites(JSON.stringify([inception]))

      expect(removeEventListener).toHaveBeenCalledWith('storage', expect.any(Function))
      expect(store.favorites).toEqual([])
    })
  })
})
