<script setup lang="ts">
import type { MovieSummary } from '@/types/movie'
import MovieCard from './MovieCard.vue'

/** Responsive grid of movie cards, exposed to screen readers as a list. */
defineProps<{
  movies: MovieSummary[]
}>()
</script>

<template>
  <ul class="movie-grid">
    <li v-for="movie in movies" :key="movie.id">
      <MovieCard :movie="movie" />
    </li>
  </ul>
</template>

<style scoped>
.movie-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(10rem, 1fr));
  gap: var(--onyx-density-md);
  width: 100%;
  margin: 0;
  padding: 0;
  list-style: none;
}
</style>
