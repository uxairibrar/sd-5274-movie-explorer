<script setup lang="ts">
import { OnyxHeadline } from 'sit-onyx'
import { useI18n } from 'vue-i18n'

// Placeholder until Phase 9 lists the favorites.
const { t } = useI18n()
</script>

<template>
  <section>
    <OnyxHeadline is="h1">{{ t('favorites.title') }}</OnyxHeadline>
    <p>{{ t('favorites.placeholder') }}</p>
  </section>
</template>
