<script setup lang="ts">
import { iconSearch, iconStar } from '@sit-onyx/icons'
import { OnyxNavBar, OnyxNavItem } from 'sit-onyx'
import { useI18n } from 'vue-i18n'

/**
 * App-wide header: app name (links home) and the main navigation.
 * OnyxNavBar renders the `<header>` and `<nav>` landmarks; nav items use the router
 * wired into onyx, so the active item follows the current route.
 * The favorites count badge is added in Phase 9.
 */
const { t } = useI18n()
</script>

<template>
  <OnyxNavBar :app-name="t('app.title')">
    <OnyxNavItem :label="t('nav.search')" :icon="iconSearch" link="/" />
    <OnyxNavItem :label="t('nav.favorites')" :icon="iconStar" link="/favorites" />
  </OnyxNavBar>
</template>
