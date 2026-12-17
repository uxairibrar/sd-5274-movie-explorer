<script setup lang="ts">
import { OnyxCard, OnyxHeadline } from 'sit-onyx'
import { computed, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'

import type { MovieSummary } from '@/types/movie'
import FavoriteButton from './FavoriteButton.vue'

/** Poster shown when a movie's own poster can't be loaded. */
const FALLBACK_POSTER_URL = '/posters/fallback.svg'

/**
 * A movie in a result list: poster, title, release date and a favorite toggle.
 * The title is the link to the details page; a stretched link makes the whole card clickable,
 * while the favorite button sits above it (a button can't be nested inside a link).
 */
const props = defineProps<{
  movie: MovieSummary
}>()

const { t, locale } = useI18n()

const posterFailed = ref(false)
watch(
  () => props.movie.posterUrl,
  () => (posterFailed.value = false),
)
const posterSrc = computed(() => (posterFailed.value ? FALLBACK_POSTER_URL : props.movie.posterUrl))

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
    <img
      class="movie-card__poster"
      :src="posterSrc"
      :alt="t('movie.posterAlt', { title: movie.title })"
      width="400"
      height="600"
      loading="lazy"
      @error="posterFailed = true"
    />
    <OnyxHeadline is="h2" class="movie-card__title">
      <RouterLink class="movie-card__link" :to="detailsLink">{{ movie.title }}</RouterLink>
    </OnyxHeadline>
    <time class="movie-card__date" :datetime="movie.releaseDate">{{ formattedReleaseDate }}</time>
    <FavoriteButton class="movie-card__favorite" :movie="movie" />
  </OnyxCard>
</template>

<style scoped>
.movie-card {
  position: relative;
  height: 100%;
}

.movie-card:hover {
  border-color: var(--onyx-color-component-focus-primary, var(--onyx-color-base-primary-500));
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
  border-radius: var(--onyx-radius-sm);
}

/* onyx headlines are position: relative, which would keep the stretched link inside the title. */
.movie-card__title {
  position: static;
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
}

/* Above the stretched link, so it toggles the favorite instead of opening the details. */
.movie-card__favorite {
  position: absolute;
  top: var(--onyx-density-sm);
  right: var(--onyx-density-sm);
  z-index: 1;
  background-color: var(--onyx-color-base-background-blank);
}
</style>
