<script setup lang="ts">
import { iconSearch, iconStar } from '@sit-onyx/icons'
import { OnyxButton, OnyxHeadline } from 'sit-onyx'
import { useI18n } from 'vue-i18n'

import EmptyState from '@/components/EmptyState.vue'
import MovieGrid from '@/components/MovieGrid.vue'
import { useFavoritesStore } from '@/stores/favorites'

/** The user's favorite movies, rendered straight from the store (no requests, D-003). */
const { t } = useI18n()
const favorites = useFavoritesStore()
</script>

<template>
  <section class="favorites">
    <OnyxHeadline is="h1">{{ t('favorites.title') }}</OnyxHeadline>

    <EmptyState
      v-if="favorites.count === 0"
      :message="t('favorites.empty')"
      :description="t('favorites.emptyHint')"
      :icon="iconStar"
    >
      <template #action>
        <OnyxButton :label="t('favorites.searchMovies')" :icon="iconSearch" link="/" />
      </template>
    </EmptyState>

    <template v-else>
      <p class="favorites__count" role="status">{{ t('favorites.count', favorites.count) }}</p>
      <MovieGrid :movies="favorites.favorites" />
    </template>
  </section>
</template>

<style scoped>
.favorites {
  display: flex;
  flex-direction: column;
  gap: var(--onyx-density-md);
  padding-block: var(--onyx-density-xl);
}

.favorites__count {
  margin: 0;
}
</style>
