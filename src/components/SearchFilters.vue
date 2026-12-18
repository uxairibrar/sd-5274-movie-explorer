<script setup lang="ts">
import { iconFilter } from '@sit-onyx/icons'
import {
  OnyxAccordion,
  OnyxAccordionItem,
  OnyxButton,
  OnyxIcon,
  OnyxSegmentedControl,
  OnyxStepper,
} from 'sit-onyx'
import { computed, ref, useTemplateRef } from 'vue'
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

/** Range accepted by the year fields, also shown as placeholders while a field is empty. */
const YEAR_MIN = 1900
const YEAR_MAX = new Date().getFullYear()
/** "Any" plus the rating thresholds offered; `0` stands for "no minimum". */
const RATING_STEPS = [8, 8.5, 9] as const

const activeCount = computed(() => countActiveFilters(filters.value))
/** The panel starts open, so the filters are visible right away; users can collapse it. */
const openItems = ref<string[]>(['filters'])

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

/**
 * onyx steps an empty year field from 0, so its +/− buttons and arrow keys would always jump to
 * 1900. Instead, the first step from an empty field starts at its placeholder: "until" − gives the
 * year before the current one, "from" + gives 1901. The direction is noted while the press is
 * captured, before onyx handles it.
 */
let pendingStep: 1 | -1 | null = null

function noteStep(direction: 1 | -1): void {
  pendingStep = direction
  // Forget it after this event, so a later typed value is never treated as a step.
  setTimeout(() => (pendingStep = null))
}

/** Notes a click on a stepper's −/+ button; − comes before the field, + after it. */
function onYearClick(event: MouseEvent): void {
  const wrapper = event.currentTarget
  if (!(event.target instanceof Element) || !(wrapper instanceof HTMLElement)) return
  const button = event.target.closest('button')
  const input = wrapper.querySelector('input')
  if (!button || !input) return
  const inputIsAfter = button.compareDocumentPosition(input) & Node.DOCUMENT_POSITION_FOLLOWING
  noteStep(inputIsAfter ? -1 : 1)
}

/** Notes the arrow keys, which onyx also uses to step. */
function onYearKeydown(event: KeyboardEvent): void {
  if (event.key === 'ArrowUp') noteStep(1)
  else if (event.key === 'ArrowDown') noteStep(-1)
}

/** Applies a year from a stepper, starting a first step from an empty field at its placeholder. */
function updateYear(field: 'yearFrom' | 'yearTo', value: number | undefined): void {
  const step = pendingStep
  pendingStep = null
  let year = value ?? null
  if (year !== null && step !== null && filters.value[field] === null) {
    const start = field === 'yearFrom' ? YEAR_MIN : YEAR_MAX
    year = Math.min(YEAR_MAX, Math.max(YEAR_MIN, start + step))
  }
  update(field === 'yearFrom' ? { yearFrom: year } : { yearTo: year })
}

/** Adds or removes one genre, keeping the others. */
function toggleGenre(genre: string, selected: boolean): void {
  const others = filters.value.genres.filter((value) => value !== genre)
  update({ genres: selected ? [...others, genre] : others })
}

/** The checked state of a checkbox change event. */
function isChecked(event: Event): boolean {
  return event.target instanceof HTMLInputElement && event.target.checked
}

const body = useTemplateRef<HTMLElement>('body')

/**
 * Resets every filter. The Clear button then disappears, so keyboard focus moves to the panel's
 * "Filters" header instead of getting lost.
 */
function clear(): void {
  filters.value = { ...NO_FILTERS, genres: [] }
  body.value?.closest('details')?.querySelector('summary')?.focus()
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

      <div ref="body" class="search-filters__body">
        <!--
          Genres as toggle chips: real checkboxes (keyboard and screen readers treat them as such),
          visually hidden inside a pill-shaped label. onyx has no selectable chip; OnyxFilterTag is
          for removing active filters and does not expose a checked state.
        -->
        <fieldset class="search-filters__genres">
          <legend>{{ t('filters.genres') }}</legend>
          <div class="search-filters__chips">
            <label v-for="option in genreOptions" :key="option.value" class="search-filters__chip">
              <input
                class="onyx-visually-hidden"
                type="checkbox"
                :value="option.value"
                :checked="filters.genres.includes(option.value)"
                @change="toggleGenre(option.value, isChecked($event))"
              />
              {{ option.label }}
            </label>
          </div>
        </fieldset>

        <div class="search-filters__years">
          <div @click.capture="onYearClick" @keydown.capture="onYearKeydown">
            <OnyxStepper
              :label="t('filters.yearFrom')"
              :min="YEAR_MIN"
              :max="YEAR_MAX"
              :placeholder="String(YEAR_MIN)"
              :format-number="false"
              :model-value="filters.yearFrom"
              @update:model-value="updateYear('yearFrom', $event ?? undefined)"
            />
          </div>
          <div @click.capture="onYearClick" @keydown.capture="onYearKeydown">
            <OnyxStepper
              :label="t('filters.yearTo')"
              :min="YEAR_MIN"
              :max="YEAR_MAX"
              :placeholder="String(YEAR_MAX)"
              :format-number="false"
              :model-value="filters.yearTo"
              @update:model-value="updateYear('yearTo', $event ?? undefined)"
            />
          </div>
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

        <!-- Only offered when there is something to clear. -->
        <OnyxButton
          v-if="activeCount > 0"
          class="search-filters__clear"
          :label="t('filters.clear')"
          mode="outline"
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

/* No extra inset: the header and fields line up with the search field above. */
.search-filters :deep(.onyx-accordion-item__header),
.search-filters :deep(.onyx-accordion-item__panel) {
  padding-inline: 0;
}

.search-filters__genres {
  margin: 0;
  padding: 0;
  border: 0;
}

.search-filters__chips {
  display: flex;
  flex-wrap: wrap;
  gap: var(--onyx-density-xs);
}

.search-filters__chip {
  display: inline-flex;
  align-items: center;
  min-height: 2rem;
  padding: 0 var(--onyx-density-sm);
  border: 1px solid var(--onyx-color-component-border-neutral);
  border-radius: var(--onyx-radius-full);
  background-color: var(--onyx-color-base-background-blank);
  color: var(--onyx-color-text-icons-neutral-intense);
  font-size: var(--onyx-font-size-sm, 0.875rem);
  cursor: pointer;
  user-select: none;
}

.search-filters__chip:hover {
  border-color: var(--onyx-color-base-primary-500);
}

.search-filters__chip:has(input:checked) {
  border-color: var(--onyx-color-base-primary-500);
  background-color: var(--onyx-color-base-primary-500);
  color: var(--onyx-color-text-icons-neutral-inverted);
}

.search-filters__chip:has(input:focus-visible) {
  outline: var(--onyx-outline-width, 2px) solid var(--onyx-color-component-focus-primary);
  outline-offset: 2px;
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

.search-filters__genres legend,
.search-filters__rating legend {
  margin-bottom: var(--onyx-density-2xs);
  font-weight: var(--onyx-font-weight-semibold, 600);
}

.search-filters__clear {
  align-self: flex-start;
}
</style>
