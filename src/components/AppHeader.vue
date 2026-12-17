<script setup lang="ts">
import { iconSearch, iconStar } from '@sit-onyx/icons'
import { OnyxBadge, OnyxIcon, OnyxNavBar, OnyxNavItem } from 'sit-onyx'
import { useI18n } from 'vue-i18n'

import { useFavoritesStore } from '@/stores/favorites'
import LanguageSwitcher from './LanguageSwitcher.vue'

/**
 * App-wide header: app name (links home) and the main navigation.
 * OnyxNavBar renders the `<header>` and `<nav>` landmarks; nav items use the router
 * wired into onyx, so the active item follows the current route.
 * The Favorites item shows the number of favorites; the badge is hidden from screen readers
 * and the count is part of the link text instead ("Favorites, 3 movies").
 * The language switcher sits in the context area on the right.
 */
const { t } = useI18n()
const favorites = useFavoritesStore()
</script>

<template>
  <OnyxNavBar :app-name="t('app.title')">
    <OnyxNavItem :label="t('nav.search')" :icon="iconSearch" link="/" />
    <OnyxNavItem :label="t('nav.favorites')" :icon="iconStar" link="/favorites">
      <OnyxIcon :icon="iconStar" />
      <span>{{ t('nav.favorites') }}</span>
      <template v-if="favorites.count > 0">
        <OnyxBadge class="app-header__badge" color="primary" aria-hidden="true">
          {{ favorites.count }}
        </OnyxBadge>
        <span class="onyx-visually-hidden">{{ t('nav.favoritesCount', favorites.count) }}</span>
      </template>
    </OnyxNavItem>

    <template #contextArea>
      <LanguageSwitcher />
    </template>
  </OnyxNavBar>
</template>
