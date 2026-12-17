<script setup lang="ts">
import { iconStar, iconStarFilled } from '@sit-onyx/icons'
import { OnyxIconButton } from 'sit-onyx'
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

import { useFavoritesStore } from '@/stores/favorites'
import type { MovieSummary } from '@/types/movie'

/**
 * Star toggle that adds or removes a movie from the favorites.
 * The label names the movie and stays the same; `aria-pressed` tells screen readers whether
 * it is a favorite, and the filled star shows it visually.
 */
const props = defineProps<{
  movie: MovieSummary
}>()

const { t } = useI18n()
const favorites = useFavoritesStore()

const isFavorite = computed(() => favorites.isFavorite(props.movie.id))
</script>

<template>
  <OnyxIconButton
    class="favorite-button"
    :class="{ 'favorite-button--active': isFavorite }"
    :label="t('favorites.toggle', { title: movie.title })"
    :icon="isFavorite ? iconStarFilled : iconStar"
    :aria-pressed="isFavorite"
    color="primary"
    @click="favorites.toggleFavorite(movie)"
  />
</template>
