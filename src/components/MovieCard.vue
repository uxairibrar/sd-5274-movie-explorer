<script setup lang="ts">
import { OnyxCard, OnyxHeadline } from 'sit-onyx'
import { computed, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'

import type { MovieSummary } from '@/types/movie'

/** Poster shown when a movie's own poster can't be loaded. */
const FALLBACK_POSTER_URL = '/posters/fallback.svg'

/** A movie in a result list: poster, title and release date. The whole card links to its details. */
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
  <OnyxCard class="movie-card" :link="detailsLink">
    <img
      class="movie-card__poster"
      :src="posterSrc"
      :alt="t('movie.posterAlt', { title: movie.title })"
      width="400"
      height="600"
      loading="lazy"
      @error="posterFailed = true"
    />
    <OnyxHeadline is="h2" class="movie-card__title">{{ movie.title }}</OnyxHeadline>
    <time class="movie-card__date" :datetime="movie.releaseDate">{{ formattedReleaseDate }}</time>
  </OnyxCard>
</template>

<style scoped>
.movie-card {
  height: 100%;
}

.movie-card__poster {
  display: block;
  width: 100%;
  height: auto;
  aspect-ratio: 2 / 3;
  object-fit: cover;
  border-radius: var(--onyx-radius-sm);
}

.movie-card__date {
  color: var(--onyx-color-text-icons-neutral-medium);
}
</style>
