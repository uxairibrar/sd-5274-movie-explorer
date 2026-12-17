<script setup lang="ts">
import { OnyxInput } from 'sit-onyx'
import { useI18n } from 'vue-i18n'

/** Labelled search input for movie titles. onyx provides the labelled clear button. */
const query = defineModel<string>({ required: true })

const { t } = useI18n()
</script>

<template>
  <div class="search-bar" role="search">
    <OnyxInput
      v-model="query"
      type="search"
      :label="t('search.label')"
      :placeholder="t('search.placeholder')"
      autocomplete="off"
    />
  </div>
</template>

<style scoped>
.search-bar {
  width: 100%;
  max-width: 40rem;
}
</style>
