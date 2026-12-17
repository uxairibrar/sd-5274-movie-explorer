<script setup lang="ts">
import { iconSearch, iconSearchX } from '@sit-onyx/icons'
import { OnyxHeadline } from 'sit-onyx'
import { useI18n } from 'vue-i18n'

import EmptyState from '@/components/EmptyState.vue'
import ErrorState from '@/components/ErrorState.vue'
import LoadingState from '@/components/LoadingState.vue'
import MovieGrid from '@/components/MovieGrid.vue'
import SearchBar from '@/components/SearchBar.vue'
import { useMovieSearch } from '@/composables/useMovieSearch'

const { t } = useI18n()
const { query, searchedQuery, results, total, loading, error, retry, hasResults, isIdle } =
  useMovieSearch()
</script>

<template>
  <section class="home">
    <OnyxHeadline is="h1">{{ t('home.title') }}</OnyxHeadline>
    <p>{{ t('home.intro') }}</p>

    <SearchBar v-model="query" />

    <EmptyState v-if="isIdle" :message="t('home.idle')" :icon="iconSearch" />
    <LoadingState v-else-if="loading" :label="t('search.loading')" />
    <ErrorState v-else-if="error" :error="error" @retry="retry" />
    <EmptyState
      v-else-if="!hasResults"
      :message="t('home.noResults', { query: searchedQuery })"
      :description="t('home.noResultsHint')"
      :icon="iconSearchX"
    />
    <template v-else>
      <p class="home__count" role="status">{{ t('home.resultCount', total) }}</p>
      <MovieGrid :movies="results" />
    </template>
  </section>
</template>

<style scoped>
.home {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--onyx-density-md);
  padding-block: var(--onyx-density-xl);
}

.home__count {
  align-self: flex-start;
  margin: 0;
}
</style>
