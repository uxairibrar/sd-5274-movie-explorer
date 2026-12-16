<script setup lang="ts">
import { iconSearch } from '@sit-onyx/icons'
import { OnyxHeadline, OnyxIcon } from 'sit-onyx'
</script>

<template>
  <main class="home">
    <OnyxIcon :icon="iconSearch" size="48px" color="primary" />
    <OnyxHeadline is="h1">Movie Explorer</OnyxHeadline>
    <p>Search for movies, view their details and keep a list of favorites.</p>
  </main>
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
