<script setup lang="ts">
import type { MovieSummary } from '@/types/movie'
import MovieCard from './MovieCard.vue'

/**
 * Responsive grid of movie cards (1 to 4 per row by screen size), exposed to screen readers as a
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
 * Equal-width columns by screen size, at onyx's breakpoints:
 * mobile 1, tablet 2, small desktop 3, large desktop 4 cards per row.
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
  --movie-grid-columns: 1;
  --movie-grid-gap: 1.5rem;
  --movie-card-max-width: 13rem;
}

@media (min-width: 577px) {
  .movie-grid {
    --movie-grid-columns: 2;
  }
}

@media (min-width: 993px) {
  .movie-grid {
    --movie-grid-columns: 3;
  }
}

@media (min-width: 1441px) {
  .movie-grid {
    --movie-grid-columns: 4;
  }
}

/* Long titles wrap instead of widening a column (no horizontal scrolling). */
.movie-grid > li {
  min-width: 0;
}
</style>
