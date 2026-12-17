<script setup lang="ts">
import { iconSearch } from '@sit-onyx/icons'
import { OnyxHeadline, OnyxIcon } from 'sit-onyx'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
</script>

<template>
  <section class="home">
    <OnyxIcon :icon="iconSearch" size="48px" color="primary" />
    <OnyxHeadline is="h1">{{ t('app.title') }}</OnyxHeadline>
    <p>{{ t('home.intro') }}</p>
  </section>
</template>

<style scoped>
.home {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--onyx-density-md);
  padding: var(--onyx-density-3xl) var(--onyx-density-md);
  text-align: center;
}
</style>
