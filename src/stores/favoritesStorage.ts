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
 * Turns stored text into favorites. Returns `null` when the text is not a JSON list at all.
 * Inside a list, invalid or duplicate entries are dropped individually, so one broken entry
 * doesn't lose the others, and only the summary fields are kept.
 */
function parseFavorites(raw: string): MovieSummary[] | null {
  let parsed: unknown
  try {
    parsed = JSON.parse(raw)
  } catch {
    console.warn('Saved favorites are not valid JSON and were discarded.')
    return null
  }
  if (!Array.isArray(parsed)) {
    console.warn('Saved favorites have an unexpected format and were discarded.')
    return null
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
 * Reads the saved favorites. Never throws: unreadable storage, invalid JSON or a wrong shape
 * give an empty list (with a warning).
 */
export function loadFavorites(): MovieSummary[] {
  let raw: string | null
  try {
    raw = getStorage()?.getItem(FAVORITES_STORAGE_KEY) ?? null
  } catch (error) {
    console.warn('Favorites could not be read from localStorage; starting empty.', error)
    return []
  }
  return raw === null ? [] : (parseFavorites(raw) ?? [])
}

/**
 * Calls `onChange` whenever another browser tab changes the saved favorites (REQ-033).
 * The browser fires the `storage` event only in *other* tabs, never in the tab that wrote.
 * The new data is validated like on load; data that is not a list at all is ignored, and
 * storage cleared in another tab counts as an empty list.
 * @returns A function that stops listening.
 */
export function onFavoritesChangedElsewhere(
  onChange: (favorites: MovieSummary[]) => void,
): () => void {
  function handleStorage(event: StorageEvent): void {
    // `key` is null when another tab cleared the whole storage.
    if (event.key !== null && event.key !== FAVORITES_STORAGE_KEY) return
    if (event.storageArea !== null && event.storageArea !== getStorage()) return

    if (event.key === null || event.newValue === null) {
      onChange([])
      return
    }
    const favorites = parseFavorites(event.newValue)
    if (favorites) onChange(favorites)
  }

  window.addEventListener('storage', handleStorage)
  return () => window.removeEventListener('storage', handleStorage)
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
