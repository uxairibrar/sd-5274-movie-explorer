import { defineStore } from 'pinia'
import { computed, ref, watch } from 'vue'

import { toMovieSummary } from '@/types/movie'
import type { MovieSummary } from '@/types/movie'
import { loadFavorites, saveFavorites } from './favoritesStorage'

/**
 * Global favorites (D-003): a list of movie summaries without duplicates, restored from
 * localStorage when the store is created and saved after every change. Storage problems never
 * break the store; it then keeps working in memory.
 */
export const useFavoritesStore = defineStore('favorites', () => {
  /** Favorite movies, in the order they were added. Change them only through the actions below. */
  const favorites = ref<MovieSummary[]>(loadFavorites())

  /** IDs of all favorites, for O(1) lookups. */
  const favoriteIds = computed(() => new Set(favorites.value.map((movie) => movie.id)))
  const count = computed(() => favorites.value.length)

  /** Whether the movie with this ID is a favorite. */
  function isFavorite(id: string): boolean {
    return favoriteIds.value.has(id)
  }

  /** Adds a movie (stored as a summary, also when given full details). Does nothing if already a favorite. */
  function addFavorite(movie: MovieSummary): void {
    if (isFavorite(movie.id)) return
    favorites.value.push(toMovieSummary(movie))
  }

  /** Removes the movie with this ID. Does nothing if it isn't a favorite. */
  function removeFavorite(id: string): void {
    if (!isFavorite(id)) return
    favorites.value = favorites.value.filter((movie) => movie.id !== id)
  }

  /** Adds the movie if it isn't a favorite yet, otherwise removes it. */
  function toggleFavorite(movie: MovieSummary): void {
    if (isFavorite(movie.id)) removeFavorite(movie.id)
    else addFavorite(movie)
  }

  watch(favorites, (value) => saveFavorites(value), { deep: true })

  return { favorites, count, isFavorite, addFavorite, removeFavorite, toggleFavorite }
})
