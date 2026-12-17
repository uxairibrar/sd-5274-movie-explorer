<script setup lang="ts">
import { OnyxLoadingIndicator } from 'sit-onyx'
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

/** Loading indicator with a text that screen readers announce politely. */
const props = defineProps<{
  /** Text shown and announced while loading. Defaults to a generic "Loading…". */
  label?: string
}>()

const { t } = useI18n()
const text = computed(() => props.label ?? t('states.loading'))
</script>

<template>
  <div class="loading-state" role="status" aria-live="polite">
    <OnyxLoadingIndicator />
    <span>{{ text }}</span>
  </div>
</template>

<style scoped>
.loading-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--onyx-density-sm);
  padding: var(--onyx-density-xl) var(--onyx-density-md);
  color: var(--onyx-color-text-icons-neutral-medium);
}
</style>
