<script setup lang="ts">
import { OnyxHeadline } from 'sit-onyx'
import { useI18n } from 'vue-i18n'

// Placeholder until Phase 7 loads the movie. The ID comes from the route (`props: true`).
defineProps<{ id: string }>()

const { t } = useI18n()
</script>

<template>
  <section>
    <OnyxHeadline is="h1">{{ t('details.title') }}</OnyxHeadline>
    <p>{{ t('details.placeholder', { id }) }}</p>
  </section>
</template>
