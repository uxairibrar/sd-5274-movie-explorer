<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute } from 'vue-router'

/**
 * Bar under the header with the current page's title (from the route's `meta.titleKey`).
 * It holds the page's only `<h1>`, so the views start their own headings at `<h2>`.
 */
const { t } = useI18n()
const route = useRoute()

const title = computed(() => (route.meta.titleKey ? t(route.meta.titleKey) : ''))
</script>

<template>
  <div v-if="title" class="page-title-bar">
    <h1 class="page-title-bar__title">{{ title }}</h1>
  </div>
</template>

<style scoped>
/* Directly under the nav bar, beside the sidebar: centered title, full-width divider below. */
.page-title-bar {
  padding: var(--onyx-density-xl) var(--onyx-density-md) var(--onyx-density-md);
  border-bottom: 1px solid var(--onyx-color-component-border-neutral);
  text-align: center;
}

.page-title-bar__title {
  margin: 0;
  font-size: 2rem;
  line-height: 1.25;
  font-weight: 700;
  color: var(--onyx-color-text-icons-primary-intense);
  overflow-wrap: anywhere;
}

@media (max-width: 576px) {
  .page-title-bar__title {
    font-size: 1.5rem;
  }
}
</style>
