<script setup lang="ts">
import { iconArrowSmallLeft, iconStarFilled, iconVideocamDisabled } from '@sit-onyx/icons'
import { OnyxAvatar, OnyxHeadline, OnyxIcon, OnyxLink, OnyxTag } from 'sit-onyx'
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute, useRouter } from 'vue-router'

import EmptyState from '@/components/EmptyState.vue'
import FavoriteButton from '@/components/FavoriteButton.vue'
import ErrorState from '@/components/ErrorState.vue'
import LoadingState from '@/components/LoadingState.vue'
import MoviePoster from '@/components/MoviePoster.vue'
import { useGenreLabel } from '@/composables/useGenreLabel'
import { useMovieDetails } from '@/composables/useMovieDetails'

/** The movie ID from the URL (`/movie/:id`, passed as a prop by the router). */
const props = defineProps<{ id: string }>()

const { t, locale } = useI18n()
const genreLabel = useGenreLabel()
const route = useRoute()
const router = useRouter()
const { movie, loading, error, retry, isNotFound } = useMovieDetails(() => props.id)

/** The rating in the active language's number format, e.g. "8.5" or "8,5". */
const rating = computed(() =>
  movie.value
    ? new Intl.NumberFormat(locale.value, { minimumFractionDigits: 1 }).format(movie.value.rating)
    : '',
)

/** Release date in the active locale. Parsed as UTC so the date never shifts by a day. */
const releaseDate = computed(() =>
  movie.value
    ? new Intl.DateTimeFormat(locale.value, { dateStyle: 'long', timeZone: 'UTC' }).format(
        new Date(`${movie.value.releaseDate}T00:00:00Z`),
      )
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

/**
 * Director and cast, each shown as its own group of person cards. Falls back to the plain names
 * (shown with initials) when the movie has no photo data.
 */
const peopleGroups = computed(() => {
  if (!movie.value) return []
  const { id, director, cast, directors, castMembers } = movie.value
  return [
    {
      id: `director-${id}`,
      title: t('details.director'),
      people: directors ?? [{ name: director, imageUrl: null }],
    },
    {
      id: `cast-${id}`,
      title: t('details.cast'),
      people: castMembers ?? cast.map((name) => ({ name, imageUrl: null })),
    },
  ]
})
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
      <MoviePoster class="details__poster" :src="movie.posterUrl" :title="movie.title" />

      <div class="details__info">
        <OnyxHeadline is="h2" class="details__title">{{ movie.title }}</OnyxHeadline>

        <!-- Release date and rating on one line; "Rating" is spelled out for screen readers. -->
        <p class="details__meta">
          <time :datetime="movie.releaseDate">{{ releaseDate }}</time>
          <span aria-hidden="true">·</span>
          <span class="details__rating">
            <OnyxIcon class="details__rating-icon" :icon="iconStarFilled" aria-hidden="true" />
            <span class="onyx-visually-hidden">{{ t('details.rating') }}</span>{{
              t('details.ratingValue', { rating })
            }}
          </span>
        </p>

        <ul class="details__genres" :aria-label="t('details.genres')">
          <li v-for="genre in movie.genres" :key="genre">
            <OnyxTag :label="genreLabel(genre)" />
          </li>
        </ul>

        <p class="details__plot">{{ movie.plot }}</p>

        <FavoriteButton class="details__favorite" :movie="movie" show-label />
      </div>

      <section
        v-for="group in peopleGroups"
        :key="group.id"
        class="details__people"
        :aria-labelledby="group.id"
      >
        <h3 :id="group.id" class="details__people-title">{{ group.title }}</h3>
        <ul class="details__people-list">
          <li v-for="person in group.people" :key="person.name" class="details__person">
            <!-- The name is shown next to it, so the avatar's own label is hidden. -->
            <OnyxAvatar
              :full-name="person.name"
              :src="person.imageUrl ?? undefined"
              size="48px"
              aria-hidden="true"
            />
            <span class="details__person-name">{{ person.name }}</span>
          </li>
        </ul>
      </section>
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

  .details__poster {
    justify-self: center;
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
  box-shadow: var(--onyx-shadow-medium-bottom);
}

.details__info {
  display: flex;
  flex-direction: column;
  gap: var(--onyx-density-md);
}

.details__title {
  font-size: 2.25rem;
  line-height: 2.75rem;
  overflow-wrap: anywhere;
}

@media (max-width: 576px) {
  .details__title {
    font-size: 1.75rem;
    line-height: 2.25rem;
  }
}

/* Date · rating, right under the title. */
.details__meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--onyx-density-xs);
  margin: calc(-1 * var(--onyx-density-xs)) 0 0;
  color: var(--onyx-color-text-icons-neutral-medium);
  font-size: 1.125rem;
}

.details__rating {
  display: inline-flex;
  align-items: center;
  gap: var(--onyx-density-3xs);
  color: var(--onyx-color-text-icons-neutral-intense);
  font-weight: var(--onyx-font-weight-semibold, 600);
}

.details__rating-icon {
  color: var(--onyx-color-text-icons-warning-intense, var(--onyx-color-base-warning-500));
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
  font-size: 1.0625rem;
  line-height: 1.6;
}

.details__favorite {
  align-self: flex-start;
}

/* Director and cast: full width below poster and text, each set apart by a divider. */
.details__people {
  grid-column: 1 / -1;
  padding-top: var(--onyx-density-lg);
  border-top: 1px solid var(--onyx-color-component-border-neutral);
}

.details__people-title {
  margin: 0 0 var(--onyx-density-md);
  font-size: 1.25rem;
}

.details__people-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(14rem, 1fr));
  gap: var(--onyx-density-sm);
  margin: 0;
  padding: 0;
  list-style: none;
}

/* A person card: photo (or initials) and name side by side. */
.details__person {
  display: flex;
  align-items: center;
  gap: var(--onyx-density-sm);
  padding: var(--onyx-density-sm);
  border: 1px solid var(--onyx-color-component-border-neutral);
  border-radius: var(--onyx-radius-md);
  background-color: var(--onyx-color-base-background-blank);
}

.details__person-name {
  font-weight: var(--onyx-font-weight-semibold, 600);
  overflow-wrap: anywhere;
}
</style>
