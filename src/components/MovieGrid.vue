<script setup lang="ts">
import type { MovieSummary } from '@/types/movie'
import MovieCard from './MovieCard.vue'

/**
 * Responsive grid of movie cards (2 to 4 per row by screen size), exposed to screen readers as a
 * list. Cards in a row share the row's height.
 */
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
/*
 * Equal-width columns by screen size: 2 cards per row on phones, 3 on tablets and small laptops,
 * 4 on wide screens. 2 and 4 columns split a results page of 8 into full rows.
 */
.movie-grid {
  display: grid;
  grid-template-columns: repeat(var(--movie-grid-columns), minmax(0, 1fr));
  gap: var(--movie-grid-gap);
  width: 100%;
  /* Cards are at most --movie-card-max-width wide; the grid is centered in the content area. */
  max-width: calc(
    var(--movie-grid-columns) * var(--movie-card-max-width) + (var(--movie-grid-columns) - 1) *
      var(--movie-grid-gap)
  );
  margin: 0 auto;
  padding: 0;
  list-style: none;
  --movie-grid-columns: 2;
  --movie-grid-gap: var(--onyx-density-md);
  --movie-card-max-width: 16rem;
}

@media (min-width: 577px) {
  .movie-grid {
    --movie-grid-columns: 3;
    --movie-grid-gap: 1.5rem;
  }
}

@media (min-width: 1280px) {
  .movie-grid {
    --movie-grid-columns: 4;
  }
}

/* Long titles wrap instead of widening a column (no horizontal scrolling). */
.movie-grid > li {
  min-width: 0;
}
</style>
