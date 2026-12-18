<script setup lang="ts">
import { iconCompass, iconSearch } from '@sit-onyx/icons'
import { OnyxButton } from 'sit-onyx'
import { useI18n } from 'vue-i18n'

import EmptyState from '@/components/EmptyState.vue'

/** Fallback for unknown URLs: the same empty-state look as the other pages, with a way back. */
const { t } = useI18n()
</script>

<template>
  <section class="not-found">
    <EmptyState :message="t('notFound.description')" :icon="iconCompass">
      <template #action>
        <OnyxButton :label="t('notFound.backToSearch')" :icon="iconSearch" link="/" />
      </template>
    </EmptyState>
  </section>
</template>

<style scoped>
.not-found {
  padding-block: 1rem var(--onyx-density-xl);
}
</style>
