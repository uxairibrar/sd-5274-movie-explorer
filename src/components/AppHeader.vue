<script setup lang="ts">
import { iconMenu } from '@sit-onyx/icons'
import { OnyxIconButton, OnyxNavBar } from 'sit-onyx'
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

import { useSidebar } from '@/composables/useSidebar'
import LanguageSwitcher from './LanguageSwitcher.vue'

/**
 * App-wide header: app name (links home) and the language dropdown. The main navigation lives in
 * the sidebar (`AppSidebar`); on narrow screens a menu button here opens it as a drawer.
 * OnyxNavBar renders the `<header>` landmark and the single home link from `app-name`. Both
 * controls sit in its global context area, so they stay directly reachable on mobile.
 */
const { t } = useI18n()
const sidebar = useSidebar()

const showMenuButton = computed(() => sidebar?.isNarrow.value ?? false)
const menuOpen = computed(() => sidebar?.open.value ?? false)
</script>

<template>
  <OnyxNavBar class="app-header" :app-name="t('app.title')">
    <!-- The global context area stays in the bar on mobile, instead of a "more" menu. -->
    <template #globalContextArea>
      <OnyxIconButton
        v-if="showMenuButton"
        class="app-header__menu"
        :label="t('sidebar.open')"
        :icon="iconMenu"
        color="neutral"
        aria-controls="app-sidebar"
        :aria-expanded="menuOpen"
        @click="sidebar?.toggle()"
      />
      <LanguageSwitcher />
    </template>
  </OnyxNavBar>
</template>

<style scoped>
/* Same light grey as the sidebar, so header and sidebar frame the white content area. The extra class
   beats onyx's white `.onyx-nav-bar` background. */
.app-header.onyx-nav-bar {
  background-color: var(--onyx-color-base-neutral-200);
}

/* onyx's grid margin (64px on desktop, 0 on mobile) would misalign the app name with the sidebar
   and push it against the screen edge on phones: use one inset at every size instead. */
.app-header :deep(.onyx-nav-bar__content) {
  padding-inline: var(--onyx-density-md);
}

/* The app name: larger, without onyx's divider line and hover/active background box. */
.app-header :deep(.onyx-nav-bar__app) {
  border-right: none;
  padding-inline: 0;
  background-color: transparent;
}

.app-header :deep(.onyx-nav-bar__app:focus-visible) {
  outline: var(--onyx-outline-width, 2px) solid var(--onyx-color-base-primary-500);
  outline-offset: 2px;
}

.app-header :deep(.onyx-nav-bar__app span) {
  font-size: 1.25rem;
  line-height: 1.75rem;
  font-weight: 700;
}
</style>
