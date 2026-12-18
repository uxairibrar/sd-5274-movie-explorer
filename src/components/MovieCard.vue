<script setup lang="ts">
import { OnyxCard, OnyxHeadline } from 'sit-onyx'
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

import type { MovieSummary } from '@/types/movie'
import FavoriteButton from './FavoriteButton.vue'
import MoviePoster from './MoviePoster.vue'

/**
 * A movie in a result list: poster, title, release date and a favorite toggle.
 * The title is the link to the details page; a stretched link makes the whole card clickable,
 * while the favorite button sits above it (a button can't be nested inside a link).
 */
const props = defineProps<{
  movie: MovieSummary
}>()

const { locale } = useI18n()

const detailsLink = computed(() => `/movie/${encodeURIComponent(props.movie.id)}`)

/** Release date in the active locale. Parsed as UTC so the date never shifts by a day. */
const formattedReleaseDate = computed(() =>
  new Intl.DateTimeFormat(locale.value, { dateStyle: 'medium', timeZone: 'UTC' }).format(
    new Date(`${props.movie.releaseDate}T00:00:00Z`),
  ),
)
</script>

<template>
  <OnyxCard class="movie-card">
    <MoviePoster class="movie-card__poster" :src="movie.posterUrl" :title="movie.title" lazy />
    <div class="movie-card__body">
      <OnyxHeadline is="h2" class="movie-card__title">
        <RouterLink class="movie-card__link" :to="detailsLink">{{ movie.title }}</RouterLink>
      </OnyxHeadline>
      <time class="movie-card__date" :datetime="movie.releaseDate">{{ formattedReleaseDate }}</time>
    </div>
    <FavoriteButton class="movie-card__favorite" :movie="movie" />
  </OnyxCard>
</template>

<style scoped>
/* The poster fills the top of the card edge to edge; only the text below has padding. */
.movie-card {
  position: relative;
  height: 100%;
  padding: 0;
  gap: 0;
  overflow: hidden;
  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease,
    border-color 0.2s ease;
}

.movie-card:hover {
  border-color: var(--onyx-color-component-focus-primary, var(--onyx-color-base-primary-500));
  box-shadow: var(--onyx-shadow-medium-bottom);
  transform: translateY(-2px);
}

@media (prefers-reduced-motion: reduce) {
  .movie-card {
    transition: none;
  }

  .movie-card:hover {
    transform: none;
  }
}

.movie-card:has(.movie-card__link:focus-visible) {
  outline: var(--onyx-outline-width, 2px) solid var(--onyx-color-base-primary-500);
  outline-offset: 2px;
}

.movie-card__poster {
  display: block;
  width: 100%;
  height: auto;
  aspect-ratio: 2 / 3;
  object-fit: cover;
  background-color: var(--onyx-color-base-background-tinted);
}

.movie-card__body {
  display: flex;
  flex-direction: column;
  gap: var(--onyx-density-3xs);
  padding: var(--onyx-density-sm) var(--onyx-density-md) var(--onyx-density-md);
}

/*
 * onyx headlines are position: relative, which would keep the stretched link inside the title.
 * Long titles stop after two lines; the full title stays in the link text for screen readers.
 */
.movie-card__title {
  position: static;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  overflow: hidden;
}

/* Two cards share a phone's width: a smaller title keeps them balanced. */
@media (max-width: 576px) {
  .movie-card__title {
    font-size: 1rem;
    line-height: 1.375rem;
  }
}

.movie-card__link {
  color: inherit;
  text-decoration: none;
}

/* Stretched link: covers the whole card, so a click anywhere opens the details. */
.movie-card__link::after {
  content: '';
  position: absolute;
  inset: 0;
}

/* The card outline shows focus instead. */
.movie-card__link:focus-visible {
  outline: none;
}

.movie-card__date {
  color: var(--onyx-color-text-icons-neutral-medium);
  font-size: var(--onyx-font-size-sm, 0.875rem);
}

/*
 * A round chip on the poster's corner. Above the stretched link, so it toggles the favorite
 * instead of opening the details.
 */
.movie-card__favorite {
  position: absolute;
  top: var(--onyx-density-xs);
  right: var(--onyx-density-xs);
  z-index: 1;
  border-radius: var(--onyx-radius-full);
  background-color: var(--onyx-color-base-background-blank);
  box-shadow: var(--onyx-shadow-soft-bottom);
}
</style>
