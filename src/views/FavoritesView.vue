<script setup lang="ts">
import { iconSearch, iconStar } from '@sit-onyx/icons'
import { OnyxButton } from 'sit-onyx'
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
    <p class="favorites__intro">{{ t('favorites.intro') }}</p>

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
      <!-- Shown above the list and announced to screen readers when the count changes. -->
      <p class="favorites__count" role="status">
        {{ t('favorites.count', favorites.count) }}
      </p>
      <MovieGrid :movies="favorites.favorites" />
    </template>
  </section>
</template>

<style scoped>
.favorites {
  display: flex;
  flex-direction: column;
  gap: var(--onyx-density-md);
  /* 16px between the title bar's divider and the description, as on the movies page. */
  padding-block: 1rem var(--onyx-density-xl);
}

.favorites__intro {
  margin: 0;
  text-align: center;
  color: var(--onyx-color-text-icons-neutral-medium);
}

.favorites__count {
  margin: 0;
  text-align: center;
  color: var(--onyx-color-text-icons-neutral-medium);
  font-size: var(--onyx-font-size-sm, 0.875rem);
  font-weight: var(--onyx-font-weight-semibold, 600);
}
</style>
