import { isMovieSummary, toMovieSummary } from '@/types/movie'
import type { MovieSummary } from '@/types/movie'

/** localStorage key for favorites. Versioned, so a future format change never misreads old data (D-003). */
export const FAVORITES_STORAGE_KEY = 'movie-explorer:favorites:v1'

/**
 * Returns `localStorage`, or `undefined` when it can't be used. Merely accessing it can throw
 * (e.g. a `SecurityError` when storage is blocked by browser settings).
 */
function getStorage(): Storage | undefined {
  try {
    return window.localStorage
  } catch {
    return undefined
  }
}

/**
 * Reads the saved favorites. Never throws: unreadable storage, invalid JSON or a wrong shape
 * give an empty list (with a warning). Invalid or duplicate entries are dropped individually,
 * so one broken entry doesn't lose the others.
 */
export function loadFavorites(): MovieSummary[] {
  let raw: string | null
  try {
    raw = getStorage()?.getItem(FAVORITES_STORAGE_KEY) ?? null
  } catch (error) {
    console.warn('Favorites could not be read from localStorage; starting empty.', error)
    return []
  }
  if (raw === null) return []

  let parsed: unknown
  try {
    parsed = JSON.parse(raw)
  } catch {
    console.warn('Saved favorites are not valid JSON and were discarded.')
    return []
  }
  if (!Array.isArray(parsed)) {
    console.warn('Saved favorites have an unexpected format and were discarded.')
    return []
  }

  const seen = new Set<string>()
  const favorites: MovieSummary[] = []
  for (const entry of parsed) {
    if (!isMovieSummary(entry) || seen.has(entry.id)) continue
    seen.add(entry.id)
    favorites.push(toMovieSummary(entry))
  }
  if (favorites.length !== parsed.length) {
    console.warn('Some saved favorites were invalid or duplicated and were discarded.')
  }
  return favorites
}

/**
 * Saves the favorites. Never throws: when storage is unavailable or full (`QuotaExceededError`),
 * it logs a warning and the app keeps working with the favorites in memory.
 * @returns Whether the favorites were saved.
 */
export function saveFavorites(favorites: readonly MovieSummary[]): boolean {
  try {
    const storage = getStorage()
    if (!storage) throw new Error('localStorage is not available')
    storage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favorites.map(toMovieSummary)))
    return true
  } catch (error) {
    console.warn(
      'Favorites could not be saved to localStorage; they are kept for this visit only.',
      error,
    )
    return false
  }
}
