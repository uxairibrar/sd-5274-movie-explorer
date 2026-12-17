<script setup lang="ts">
import { iconFilter } from '@sit-onyx/icons'
import {
  OnyxAccordion,
  OnyxAccordionItem,
  OnyxButton,
  OnyxCheckboxGroup,
  OnyxIcon,
  OnyxSegmentedControl,
  OnyxStepper,
} from 'sit-onyx'
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'

import { useGenreLabel } from '@/composables/useGenreLabel'
import { countActiveFilters, NO_FILTERS } from '@/types/movie'
import type { MovieFilters } from '@/types/movie'

/**
 * Collapsible "Filters" group in the sidebar: genres, release year range and minimum rating. Presentational: the selected filters come in through `v-model` and every change emits
 * a complete new filters object.
 */
const props = defineProps<{
  /** Genres to offer as checkboxes. */
  genres: string[]
}>()

const filters = defineModel<MovieFilters>({ required: true })

const { t, locale } = useI18n()

/** Range accepted by the year fields. */
const YEAR_MIN = 1900
const YEAR_MAX = 2100
/** "Any" plus the rating thresholds offered; `0` stands for "no minimum". */
const RATING_STEPS = [8, 8.5, 9] as const

const activeCount = computed(() => countActiveFilters(filters.value))
/** Open the panel straight away when the page loads with filters (e.g. from a shared link). */
const openItems = ref<string[]>(activeCount.value > 0 ? ['filters'] : [])

const genreLabel = useGenreLabel()
/** Values stay English (API and URL); labels are translated and sorted in the active language. */
const genreOptions = computed(() =>
  props.genres
    .map((genre) => ({ value: genre, label: genreLabel(genre) }))
    .sort((a, b) => a.label.localeCompare(b.label, locale.value)),
)
const ratingOptions = computed(() => [
  { value: 0, label: t('filters.anyRating') },
  ...RATING_STEPS.map((rating) => ({
    value: rating,
    label: t('filters.ratingAtLeast', {
      rating: new Intl.NumberFormat(locale.value).format(rating),
    }),
  })),
])

function update(changes: Partial<MovieFilters>): void {
  filters.value = { ...filters.value, ...changes }
}

function clear(): void {
  filters.value = { ...NO_FILTERS, genres: [] }
}
</script>

<template>
  <OnyxAccordion v-model="openItems" class="search-filters">
    <OnyxAccordionItem value="filters">
      <template #header>
        <span class="search-filters__header">
          <OnyxIcon :icon="iconFilter" />
          {{ t('filters.title') }}
          <span v-if="activeCount > 0">({{ t('filters.active', activeCount) }})</span>
        </span>
      </template>

      <div class="search-filters__body">
        <OnyxCheckboxGroup
          :label="t('filters.genres')"
          :options="genreOptions"
          :model-value="filters.genres"
          orientation="vertical"
          @update:model-value="update({ genres: $event ?? [] })"
        />

        <div class="search-filters__years">
          <OnyxStepper
            :label="t('filters.yearFrom')"
            :min="YEAR_MIN"
            :max="YEAR_MAX"
            :format-number="false"
            :model-value="filters.yearFrom"
            @update:model-value="update({ yearFrom: $event ?? null })"
          />
          <OnyxStepper
            :label="t('filters.yearTo')"
            :min="YEAR_MIN"
            :max="YEAR_MAX"
            :format-number="false"
            :model-value="filters.yearTo"
            @update:model-value="update({ yearTo: $event ?? null })"
          />
        </div>

        <fieldset class="search-filters__rating">
          <legend>{{ t('filters.minRating') }}</legend>
          <OnyxSegmentedControl
            name="min-rating"
            :options="ratingOptions"
            :model-value="filters.minRating ?? 0"
            @update:model-value="update({ minRating: $event === 0 ? null : Number($event) })"
          />
        </fieldset>

        <OnyxButton
          class="search-filters__clear"
          :label="t('filters.clear')"
          mode="outline"
          :disabled="activeCount === 0"
          @click="clear"
        />
      </div>
    </OnyxAccordionItem>
  </OnyxAccordion>
</template>

<style scoped>
.search-filters {
  width: 100%;
}

.search-filters__header {
  display: inline-flex;
  align-items: center;
  gap: var(--onyx-density-xs);
}

.search-filters__body {
  display: flex;
  flex-direction: column;
  gap: var(--onyx-density-lg);
}

.search-filters__years {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--onyx-density-md);
}

.search-filters__rating {
  margin: 0;
  padding: 0;
  border: 0;
}

.search-filters__rating legend {
  margin-bottom: var(--onyx-density-2xs);
  font-weight: var(--onyx-font-weight-semibold, 600);
}

.search-filters__clear {
  align-self: flex-start;
}
</style>
