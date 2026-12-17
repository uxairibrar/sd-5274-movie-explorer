<script setup lang="ts">
import { OnyxLink } from 'sit-onyx'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
</script>

<template>
  <section>
    <p>{{ t('notFound.description') }}</p>
    <OnyxLink href="/">{{ t('notFound.backToSearch') }}</OnyxLink>
  </section>
</template>
