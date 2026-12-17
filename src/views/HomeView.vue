<script setup lang="ts">
import { iconSearch, iconSearchX } from '@sit-onyx/icons'
import { OnyxHeadline, OnyxPagination } from 'sit-onyx'
import { useTemplateRef, watch } from 'vue'
import { useI18n } from 'vue-i18n'

import EmptyState from '@/components/EmptyState.vue'
import ErrorState from '@/components/ErrorState.vue'
import LoadingState from '@/components/LoadingState.vue'
import MovieGrid from '@/components/MovieGrid.vue'
import SearchBar from '@/components/SearchBar.vue'
import SearchFilters from '@/components/SearchFilters.vue'
import { useGenres } from '@/composables/useGenres'
import { useMovieSearch } from '@/composables/useMovieSearch'

const { t } = useI18n()
const {
  query,
  searchedQuery,
  filters,
  page,
  pageCount,
  setPage,
  results,
  total,
  range,
  loading,
  error,
  retry,
  hasResults,
  isIdle,
} = useMovieSearch()
const { genres } = useGenres()

// After changing page, bring the top of the results back into view.
const searchSection = useTemplateRef<HTMLElement>('searchSection')
watch(page, () => searchSection.value?.scrollIntoView?.({ behavior: 'smooth', block: 'start' }))
</script>

<template>
  <section ref="searchSection" class="home">
    <OnyxHeadline is="h1">{{ t('home.title') }}</OnyxHeadline>
    <p>{{ t('home.intro') }}</p>

    <SearchBar v-model="query" />
    <SearchFilters v-model="filters" :genres="genres" />

    <EmptyState v-if="isIdle" :message="t('home.idle')" :icon="iconSearch" />
    <LoadingState v-else-if="loading" :label="t('search.loading')" />
    <ErrorState v-else-if="error" :error="error" @retry="retry" />
    <EmptyState
      v-else-if="!hasResults"
      :message="
        searchedQuery ? t('home.noResults', { query: searchedQuery }) : t('home.noFilterResults')
      "
      :description="t('home.noResultsHint')"
      :icon="iconSearchX"
    />
    <template v-else>
      <p class="home__count" role="status">
        {{
          pageCount > 1
            ? t('home.resultRange', { start: range.start, end: range.end, total })
            : t('home.resultCount', total)
        }}
      </p>
      <MovieGrid :movies="results" />
      <OnyxPagination
        v-if="pageCount > 1"
        :model-value="page"
        :pages="pageCount"
        @update:model-value="setPage"
      />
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
  scroll-margin-top: var(--onyx-density-4xl);
}

.home__count {
  align-self: flex-start;
  margin: 0;
}
</style>
