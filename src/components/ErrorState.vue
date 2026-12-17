<script setup lang="ts">
import { iconSync } from '@sit-onyx/icons'
import { OnyxButton, OnyxInfoCard } from 'sit-onyx'
import { useI18n } from 'vue-i18n'

import type { AppError } from '@/api/errors'

/** Shows a user-friendly message for an `AppError` with a Retry button. Announced as an alert. */
defineProps<{
  /** The error to describe. Only its translated message is shown, never the raw error. */
  error: AppError
}>()

const emit = defineEmits<{
  /** The user asked to try the failed action again. */
  retry: []
}>()

const { t } = useI18n()
</script>

<template>
  <div class="error-state" role="alert">
    <OnyxInfoCard :headline="t('states.errorTitle')" color="danger">
      {{ t(error.messageKey) }}
      <template #buttons>
        <OnyxButton :label="t('states.retry')" :icon="iconSync" @click="emit('retry')" />
      </template>
    </OnyxInfoCard>
  </div>
</template>

<style scoped>
.error-state {
  max-width: 40rem;
  margin: var(--onyx-density-xl) auto;
}
</style>
