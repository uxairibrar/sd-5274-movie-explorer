<script setup lang="ts">
import { iconStar, iconStarFilled } from '@sit-onyx/icons'
import { OnyxButton, OnyxIconButton } from 'sit-onyx'
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

import { useFavoritesStore } from '@/stores/favorites'
import type { MovieSummary } from '@/types/movie'

/**
 * Star toggle that adds or removes a movie from the favorites.
 * The label names the movie and stays the same; `aria-pressed` tells screen readers whether
 * it is a favorite, and the filled star shows it visually.
 * With `showLabel`, a text button ("Favorite") is shown instead of the star alone; it is filled
 * while the movie is a favorite. The visible text is part of its accessible name.
 */
const props = withDefaults(
  defineProps<{
    movie: MovieSummary
    /** Show a text button instead of an icon-only one, e.g. on the details page. */
    showLabel?: boolean
  }>(),
  { showLabel: false },
)

const { t } = useI18n()
const favorites = useFavoritesStore()

const isFavorite = computed(() => favorites.isFavorite(props.movie.id))
</script>

<template>
  <OnyxButton
    v-if="showLabel"
    class="favorite-button"
    :class="{ 'favorite-button--active': isFavorite }"
    :label="t('favorites.label')"
    :aria-label="t('favorites.toggle', { title: movie.title })"
    :icon="isFavorite ? iconStarFilled : iconStar"
    :aria-pressed="isFavorite"
    :mode="isFavorite ? 'default' : 'outline'"
    color="primary"
    @click="favorites.toggleFavorite(movie)"
  />
  <OnyxIconButton
    v-else
    class="favorite-button"
    :class="{ 'favorite-button--active': isFavorite }"
    :label="t('favorites.toggle', { title: movie.title })"
    :icon="isFavorite ? iconStarFilled : iconStar"
    :aria-pressed="isFavorite"
    color="primary"
    @click="favorites.toggleFavorite(movie)"
  />
</template>
