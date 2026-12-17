<script setup lang="ts">
import { iconCheckSmall, iconTranslate } from '@sit-onyx/icons'
import { OnyxButton, OnyxFlyoutMenu, OnyxMenuItem } from 'sit-onyx'
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'

import { useLocale } from '@/composables/useLocale'
import { SUPPORTED_LOCALES } from '@/i18n'
import type { AppLocale } from '@/i18n'

/** Each language's name in that language, and its `lang` code for screen readers. */
const LANGUAGES: Record<AppLocale, { name: string; lang: string }> = {
  'en-US': { name: 'English', lang: 'en' },
  'de-DE': { name: 'Deutsch', lang: 'de' },
}

/**
 * Header dropdown for the UI language. The button shows the current language; the menu lists
 * every supported language in its own name, with the current one checked. (No `active`: onyx
 * would add `aria-current="page"`, wrong for a language; the button already announces it.)
 */
const { t } = useI18n()
const { locale, setLocale } = useLocale()

const open = ref(false)
const current = computed(() => LANGUAGES[locale.value])

function choose(next: AppLocale): void {
  if (next !== locale.value) setLocale(next)
  open.value = false
}
</script>

<template>
  <OnyxFlyoutMenu
    v-model:open="open"
    class="language-switcher"
    :label="t('language.label')"
    trigger="click"
    alignment="right"
  >
    <template #button="{ trigger }">
      <OnyxButton
        v-bind="trigger"
        class="language-switcher__button"
        :label="current.name"
        :lang="current.lang"
        :icon="iconTranslate"
        :aria-label="t('language.current', { language: current.name })"
        mode="plain"
        color="neutral"
      />
    </template>

    <template #options>
      <OnyxMenuItem
        v-for="code in SUPPORTED_LOCALES"
        :key="code"
        class="language-switcher__option"
        :lang="LANGUAGES[code].lang"
        :icon="code === locale ? iconCheckSmall : undefined"
        :label="LANGUAGES[code].name"
        @click="choose(code)"
      />
    </template>
  </OnyxFlyoutMenu>
</template>
