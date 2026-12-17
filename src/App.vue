<script setup lang="ts">
import { OnyxAppLayout, OnyxPageLayout } from 'sit-onyx'

import AppHeader from '@/components/AppHeader.vue'
</script>

<template>
  <OnyxAppLayout>
    <template #navBar>
      <AppHeader />
    </template>

    <main>
      <OnyxPageLayout>
        <RouterView />
      </OnyxPageLayout>
    </main>
  </OnyxAppLayout>
</template>
