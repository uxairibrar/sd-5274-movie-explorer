import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import type { MovieDetails, MovieSummary } from '@/types/movie'
import {
  FAVORITES_STORAGE_KEY,
  loadFavorites,
  onFavoritesChangedElsewhere,
  saveFavorites,
} from '../favoritesStorage'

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

function storeRaw(value: string) {
  localStorage.setItem(FAVORITES_STORAGE_KEY, value)
}

describe('favoritesStorage', () => {
  let warn: ReturnType<typeof vi.spyOn>

  beforeEach(() => {
    localStorage.clear()
    warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  describe('loadFavorites', () => {
    it('returns an empty list when nothing is saved', () => {
      expect(loadFavorites()).toEqual([])
      expect(warn).not.toHaveBeenCalled()
    })

    it('restores what saveFavorites wrote', () => {
      saveFavorites([inception, alien])

      expect(loadFavorites()).toEqual([inception, alien])
    })

    it('discards invalid JSON', () => {
      storeRaw('{not json')

      expect(loadFavorites()).toEqual([])
      expect(warn).toHaveBeenCalled()
    })

    it.each([['{"id":"inception-2010"}'], ['"text"'], ['42'], ['null']])(
      'discards data that is not a list: %s',
      (raw) => {
        storeRaw(raw)

        expect(loadFavorites()).toEqual([])
        expect(warn).toHaveBeenCalled()
      },
    )

    it('drops invalid and duplicate entries but keeps the valid ones', () => {
      storeRaw(JSON.stringify([inception, { id: 'broken' }, null, 'text', { ...inception }, alien]))

      expect(loadFavorites()).toEqual([inception, alien])
      expect(warn).toHaveBeenCalled()
    })

    it('keeps only the summary fields of an entry', () => {
      storeRaw(JSON.stringify([{ ...inception, plot: 'extra', rating: 8.8 }]))

      expect(loadFavorites()).toEqual([inception])
    })

    it('returns an empty list when reading throws', () => {
      vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
        throw new DOMException('Blocked', 'SecurityError')
      })

      expect(loadFavorites()).toEqual([])
      expect(warn).toHaveBeenCalled()
    })

    it('returns an empty list when localStorage itself is not accessible', () => {
      vi.spyOn(window, 'localStorage', 'get').mockImplementation(() => {
        throw new DOMException('Blocked', 'SecurityError')
      })

      expect(loadFavorites()).toEqual([])
    })
  })

  describe('saveFavorites', () => {
    it('saves the favorites as JSON under the versioned key', () => {
      expect(saveFavorites([inception])).toBe(true)

      expect(JSON.parse(localStorage.getItem(FAVORITES_STORAGE_KEY)!)).toEqual([inception])
    })

    it('saves only the summary fields', () => {
      const details: MovieDetails = {
        ...inception,
        plot: 'A thief…',
        director: 'Christopher Nolan',
        cast: [],
        genres: [],
        rating: 8.8,
      }

      saveFavorites([details])

      expect(JSON.parse(localStorage.getItem(FAVORITES_STORAGE_KEY)!)).toEqual([inception])
    })

    it('reports failure without throwing when storage is full', () => {
      vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
        throw new DOMException('Full', 'QuotaExceededError')
      })

      expect(saveFavorites([inception])).toBe(false)
      expect(warn).toHaveBeenCalled()
    })

    it('reports failure without throwing when localStorage is not accessible', () => {
      vi.spyOn(window, 'localStorage', 'get').mockImplementation(() => {
        throw new DOMException('Blocked', 'SecurityError')
      })

      expect(saveFavorites([inception])).toBe(false)
    })
  })

  describe('onFavoritesChangedElsewhere', () => {
    function fire(init: StorageEventInit) {
      window.dispatchEvent(new StorageEvent('storage', { storageArea: localStorage, ...init }))
    }

    it('reports validated favorites written by another tab', () => {
      const onChange = vi.fn<(favorites: MovieSummary[]) => void>()
      const stop = onFavoritesChangedElsewhere(onChange)

      fire({ key: FAVORITES_STORAGE_KEY, newValue: JSON.stringify([{ ...alien, extra: 1 }]) })

      expect(onChange).toHaveBeenCalledWith([alien])
      stop()
    })

    it('ignores data that is not a list and other keys', () => {
      const onChange = vi.fn<(favorites: MovieSummary[]) => void>()
      const stop = onFavoritesChangedElsewhere(onChange)

      fire({ key: FAVORITES_STORAGE_KEY, newValue: 'oops' })
      fire({ key: 'other', newValue: JSON.stringify([alien]) })

      expect(onChange).not.toHaveBeenCalled()
      stop()
    })

    it('ignores events from other storage areas such as sessionStorage', () => {
      const onChange = vi.fn<(favorites: MovieSummary[]) => void>()
      const stop = onFavoritesChangedElsewhere(onChange)

      fire({ key: FAVORITES_STORAGE_KEY, newValue: '[]', storageArea: sessionStorage })

      expect(onChange).not.toHaveBeenCalled()
      stop()
    })

    it('reports an empty list when the key is removed or the storage is cleared', () => {
      const onChange = vi.fn<(favorites: MovieSummary[]) => void>()
      const stop = onFavoritesChangedElsewhere(onChange)

      fire({ key: FAVORITES_STORAGE_KEY, newValue: null })
      fire({ key: null })

      expect(onChange).toHaveBeenNthCalledWith(1, [])
      expect(onChange).toHaveBeenNthCalledWith(2, [])
      stop()
    })

    it('stops reporting after the returned function is called', () => {
      const onChange = vi.fn<(favorites: MovieSummary[]) => void>()
      const stop = onFavoritesChangedElsewhere(onChange)

      stop()
      fire({ key: FAVORITES_STORAGE_KEY, newValue: JSON.stringify([alien]) })

      expect(onChange).not.toHaveBeenCalled()
    })
  })
})
