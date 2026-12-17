import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

import { saveLocale } from '@/i18n'
import type { AppLocale } from '@/i18n'

/**
 * The active UI language and a way to change it. Changing it updates the app's texts and
 * onyx's own texts (they share one locale, see `main.ts`) and remembers the choice for the
 * next visit.
 */
export function useLocale() {
  const { locale } = useI18n({ useScope: 'global' })

  const currentLocale = computed(() => locale.value as AppLocale)

  /** Switches the UI to `next` and saves the choice. */
  function setLocale(next: AppLocale): void {
    locale.value = next
    saveLocale(next)
  }

  return { locale: currentLocale, setLocale }
}
