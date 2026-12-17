<script setup lang="ts">
import { iconArrowSmallLeft, iconVideocamDisabled } from '@sit-onyx/icons'
import { OnyxHeadline, OnyxIcon, OnyxLink, OnyxTag } from 'sit-onyx'
import { computed, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute, useRouter } from 'vue-router'

import EmptyState from '@/components/EmptyState.vue'
import FavoriteButton from '@/components/FavoriteButton.vue'
import ErrorState from '@/components/ErrorState.vue'
import LoadingState from '@/components/LoadingState.vue'
import { useGenreLabel } from '@/composables/useGenreLabel'
import { useMovieDetails } from '@/composables/useMovieDetails'

const FALLBACK_POSTER_URL = '/posters/fallback.svg'

/** The movie ID from the URL (`/movie/:id`, passed as a prop by the router). */
const props = defineProps<{ id: string }>()

const { t, locale } = useI18n()
const genreLabel = useGenreLabel()
const route = useRoute()
const router = useRouter()
const { movie, loading, error, retry, isNotFound, releaseYear } = useMovieDetails(() => props.id)

/** The rating in the active language's number format, e.g. "8.5" or "8,5". */
const rating = computed(() =>
  movie.value
    ? new Intl.NumberFormat(locale.value, { minimumFractionDigits: 1 }).format(movie.value.rating)
    : '',
)

/**
 * Back link: returns to the search the user came from (e.g. `/?q=alien`, kept in the URL,
 * D-005); otherwise to the empty search page. Recomputed on every navigation, as the browser's
 * history state is not reactive.
 */
const backLink = computed(() => {
  void route.fullPath
  const previous = router.options.history.state.back
  if (typeof previous === 'string' && router.resolve(previous).name === 'home') {
    return { href: previous, label: t('details.backToResults') }
  }
  return { href: '/', label: t('details.backToSearch') }
})

const posterFailed = ref(false)
watch(
  () => movie.value?.posterUrl,
  () => (posterFailed.value = false),
)
const posterSrc = computed(() =>
  posterFailed.value || !movie.value ? FALLBACK_POSTER_URL : movie.value.posterUrl,
)
</script>

<template>
  <section class="details">
    <p class="details__intro">{{ t('details.intro') }}</p>

    <OnyxLink class="details__back" :href="backLink.href">
      <OnyxIcon :icon="iconArrowSmallLeft" aria-hidden="true" />
      {{ backLink.label }}
    </OnyxLink>

    <LoadingState v-if="loading" :label="t('details.loading')" />

    <EmptyState
      v-else-if="isNotFound"
      :message="t('details.notFoundTitle')"
      :description="t('details.notFoundHint')"
      :icon="iconVideocamDisabled"
    >
      <template #action>
        <OnyxLink href="/">{{ t('details.backToSearch') }}</OnyxLink>
      </template>
    </EmptyState>

    <ErrorState v-else-if="error" :error="error" @retry="retry" />

    <article v-else-if="movie" class="details__movie">
      <img
        class="details__poster"
        :src="posterSrc"
        :alt="t('movie.posterAlt', { title: movie.title })"
        width="400"
        height="600"
        @error="posterFailed = true"
      />

      <div class="details__info">
        <div class="details__heading">
          <OnyxHeadline is="h2">{{ movie.title }}</OnyxHeadline>
          <FavoriteButton :movie="movie" />
        </div>
        <p class="details__year">{{ releaseYear }}</p>

        <ul class="details__genres" :aria-label="t('details.genres')">
          <li v-for="genre in movie.genres" :key="genre">
            <OnyxTag :label="genreLabel(genre)" />
          </li>
        </ul>

        <p class="details__plot">{{ movie.plot }}</p>

        <dl class="details__facts">
          <dt>{{ t('details.rating') }}</dt>
          <dd>{{ t('details.ratingValue', { rating }) }}</dd>
          <dt>{{ t('details.director') }}</dt>
          <dd>{{ movie.director }}</dd>
          <dt>{{ t('details.cast') }}</dt>
          <dd>{{ movie.cast.join(', ') }}</dd>
        </dl>
      </div>
    </article>
  </section>
</template>

<style scoped>
.details {
  display: flex;
  flex-direction: column;
  gap: var(--onyx-density-lg);
  /* 16px between the title bar's divider and the description, as on the other pages. */
  padding-block: 1rem var(--onyx-density-xl);
}

.details__intro {
  margin: 0;
  text-align: center;
  color: var(--onyx-color-text-icons-neutral-medium);
}

.details__back {
  display: inline-flex;
  align-items: center;
  gap: var(--onyx-density-3xs);
  align-self: flex-start;
}

.details__movie {
  display: grid;
  grid-template-columns: minmax(10rem, 18rem) 1fr;
  gap: var(--onyx-density-xl);
  align-items: start;
}

@media (max-width: 40rem) {
  .details__movie {
    grid-template-columns: 1fr;
  }
}

.details__poster {
  display: block;
  width: 100%;
  max-width: 18rem;
  height: auto;
  aspect-ratio: 2 / 3;
  object-fit: cover;
  border-radius: var(--onyx-radius-md);
}

.details__info {
  display: flex;
  flex-direction: column;
  gap: var(--onyx-density-md);
}

.details__heading {
  display: flex;
  align-items: center;
  gap: var(--onyx-density-sm);
}

.details__year {
  margin: 0;
  color: var(--onyx-color-text-icons-neutral-medium);
}

.details__genres {
  display: flex;
  flex-wrap: wrap;
  gap: var(--onyx-density-xs);
  margin: 0;
  padding: 0;
  list-style: none;
}

.details__plot {
  margin: 0;
  max-width: 65ch;
}

.details__facts {
  display: grid;
  grid-template-columns: max-content 1fr;
  gap: var(--onyx-density-2xs) var(--onyx-density-md);
  margin: 0;
}

.details__facts dt {
  font-weight: var(--onyx-font-weight-semibold, 600);
}

.details__facts dd {
  margin: 0;
}
</style>
