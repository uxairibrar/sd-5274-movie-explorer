<script setup lang="ts">
import { iconSearchX } from '@sit-onyx/icons'
import { OnyxPagination } from 'sit-onyx'
import { computed, useTemplateRef, watch } from 'vue'
import { useI18n } from 'vue-i18n'

import EmptyState from '@/components/EmptyState.vue'
import ErrorState from '@/components/ErrorState.vue'
import LoadingState from '@/components/LoadingState.vue'
import MovieGrid from '@/components/MovieGrid.vue'
import SearchBar from '@/components/SearchBar.vue'
import SearchFilters from '@/components/SearchFilters.vue'
import { useGenres } from '@/composables/useGenres'
import { useMovieSearch } from '@/composables/useMovieSearch'
import { useSidebar } from '@/composables/useSidebar'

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
} = useMovieSearch()
const { genres } = useGenres()

/** The sidebar's search area, when the app layout provides one and it is rendered. */
const sidebar = useSidebar()
const searchTarget = computed(() => sidebar?.searchTarget.value ?? null)
const isNarrow = computed(() => sidebar?.isNarrow.value ?? false)

// After changing page, bring the top of the results back into view.
const searchSection = useTemplateRef<HTMLElement>('searchSection')
watch(page, () => searchSection.value?.scrollIntoView?.({ behavior: 'smooth', block: 'start' }))
</script>

<template>
  <section ref="searchSection" class="home">
    <p class="home__intro">{{ t('home.intro') }}</p>

    <!--
      In the app, search and filters live in the sidebar. On narrow screens the search field stays
      here (one tap instead of opening the menu) and only the filters go into the drawer.
      Without the app layout (e.g. in tests) both stay on the page.
    -->
    <Teleport v-if="searchTarget" :to="searchTarget">
      <SearchBar v-if="!isNarrow" v-model="query" />
      <SearchFilters v-model="filters" :genres="genres" />
    </Teleport>
    <SearchBar v-if="!sidebar || isNarrow" v-model="query" />
    <SearchFilters v-if="!sidebar" v-model="filters" :genres="genres" />

    <!-- The spinner only replaces the page while there is nothing to show yet (first load). -->
    <LoadingState v-if="loading && !hasResults" :label="t('search.loading')" />
    <ErrorState v-else-if="error && !loading" :error="error" @retry="retry" />
    <EmptyState
      v-else-if="!hasResults"
      :message="
        searchedQuery ? t('home.noResults', { query: searchedQuery }) : t('home.noFilterResults')
      "
      :description="t('home.noResultsHint')"
      :icon="iconSearchX"
    />
    <template v-else>
      <!-- Shown above the results and announced to screen readers when they change. -->
      <p class="home__count" role="status">
        {{
          pageCount > 1
            ? t('home.resultRange', { start: range.start, end: range.end, total })
            : t('home.resultCount', total)
        }}
      </p>
      <!-- While the next page or search loads, the current results stay, faded and busy. -->
      <div
        class="home__results"
        :class="{ 'home__results--loading': loading }"
        :aria-busy="loading"
      >
        <MovieGrid :movies="results" />
      </div>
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
  /* 16px between the title bar's divider and the description. */
  padding-block: 1rem var(--onyx-density-xl);
  scroll-margin-top: var(--onyx-density-4xl);
}

.home__results {
  width: 100%;
  transition: opacity 0.2s;
}

.home__results--loading {
  opacity: 0.5;
}

@media (prefers-reduced-motion: reduce) {
  .home__results {
    transition: none;
  }
}

.home__intro {
  margin: 0;
  text-align: center;
  color: var(--onyx-color-text-icons-neutral-medium);
}

.home__count {
  margin: 0;
  color: var(--onyx-color-text-icons-neutral-medium);
  font-size: var(--onyx-font-size-sm, 0.875rem);
  font-weight: var(--onyx-font-weight-semibold, 600);
}
</style>
