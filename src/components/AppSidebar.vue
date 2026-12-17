<script setup lang="ts">
import { iconHome, iconStar } from '@sit-onyx/icons'
import { OnyxBadge, OnyxIcon, OnyxSidebar, OnyxSidebarItem } from 'sit-onyx'
import { computed, nextTick, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute } from 'vue-router'

import { useSidebar } from '@/composables/useSidebar'
import { useFavoritesStore } from '@/stores/favorites'

/**
 * App sidebar: the main navigation (Home, Favorites with the count) and an area the current
 * page can fill with its search field and filters. On wide screens it sits next to the page; on narrow screens it
 * is a drawer, opened from the header's menu button.
 * The favorites badge is hidden from screen readers; the count is part of the link text instead.
 * onyx marks the active item only visually, so `aria-current` is added for screen readers.
 */
const { t } = useI18n()
const route = useRoute()
const favorites = useFavoritesStore()
const sidebar = useSidebar()

const isNarrow = computed(() => sidebar?.isNarrow.value ?? false)
const temporary = computed(() =>
  isNarrow.value ? { open: sidebar?.open.value ?? false } : undefined,
)

// Going to another page closes the drawer.
watch(
  () => route.path,
  () => sidebar?.close(),
)

/**
 * onyx closes its drawer on every route change, including the query changes that filters make.
 * Those closes are ignored, so the drawer stays open while setting several filters; Escape, the
 * backdrop and the close button still close it.
 */
let routeJustChanged = false
watch(
  () => route.fullPath,
  () => {
    routeJustChanged = true
    void nextTick(() => {
      routeJustChanged = false
    })
  },
  { flush: 'sync' },
)

function onClose(): void {
  if (!routeJustChanged) sidebar?.close()
}

function setSearchTarget(element: unknown): void {
  if (sidebar) sidebar.searchTarget.value = element instanceof HTMLElement ? element : null
}
</script>

<template>
  <OnyxSidebar
    id="app-sidebar"
    class="app-sidebar"
    :label="t('sidebar.label')"
    :temporary="temporary"
    :collapse-sidebar="false"
    @close="onClose"
  >
    <nav class="app-sidebar__nav" :aria-label="t('sidebar.navigation')">
      <OnyxSidebarItem
        link="/"
        :active="route.name === 'home'"
        :aria-current="route.name === 'home' ? 'page' : undefined"
      >
        <OnyxIcon :icon="iconHome" />
        {{ t('nav.home') }}
      </OnyxSidebarItem>
      <OnyxSidebarItem
        link="/favorites"
        :active="route.name === 'favorites'"
        :aria-current="route.name === 'favorites' ? 'page' : undefined"
      >
        <OnyxIcon :icon="iconStar" />
        {{ t('nav.favorites') }}
        <template v-if="favorites.count > 0">
          <OnyxBadge class="app-sidebar__badge" color="primary" aria-hidden="true">
            {{ favorites.count }}
          </OnyxBadge>
          <span class="onyx-visually-hidden">{{ t('nav.favoritesCount', favorites.count) }}</span>
        </template>
      </OnyxSidebarItem>
    </nav>

    <div :ref="setSearchTarget" class="app-sidebar__search" />
  </OnyxSidebar>
</template>

<style scoped>
.app-sidebar__nav {
  display: flex;
  flex-direction: column;
  /* Space between the header and the first link. */
  padding-top: 1rem;
}

.app-sidebar__badge {
  margin-inline-start: auto;
}

.app-sidebar__search:not(:empty) {
  display: flex;
  flex-direction: column;
  gap: var(--onyx-density-md);
  margin-top: var(--onyx-density-md);
  padding: var(--onyx-density-md);
  border-top: 1px solid var(--onyx-color-component-border-neutral);
}
</style>
