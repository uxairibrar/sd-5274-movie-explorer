<script setup lang="ts">
import { OnyxAppLayout, OnyxPageLayout } from 'sit-onyx'

import AppHeader from '@/components/AppHeader.vue'
import AppSidebar from '@/components/AppSidebar.vue'
import PageTitleBar from '@/components/PageTitleBar.vue'
import { provideSidebar } from '@/composables/useSidebar'

// Shared by the header's menu button, the sidebar and the page that fills its filter area.
provideSidebar()
</script>

<template>
  <OnyxAppLayout>
    <template #navBar>
      <AppHeader />
    </template>

    <!-- OnyxPageLayout renders the <main> landmark; its padding is moved below the title bar. -->
    <OnyxPageLayout no-padding>
      <template #sidebar>
        <AppSidebar />
      </template>

      <PageTitleBar />
      <div class="onyx-grid-layout app-content">
        <RouterView />
      </div>
    </OnyxPageLayout>
  </OnyxAppLayout>
</template>

<style scoped>
/* The page's own spacing starts right under the title bar's divider. */
.app-content {
  padding-top: 0;
}
</style>
