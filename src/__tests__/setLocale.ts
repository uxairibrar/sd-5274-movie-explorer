import { defineComponent, nextTick } from 'vue'
import { mount } from '@vue/test-utils'
import { useI18n } from 'vue-i18n'

import type { AppLocale } from '@/i18n'

/**
 * Switches the app's global locale in a test, like the language dropdown does. The global setup
 * resets it to English after each test.
 */
export async function setLocale(locale: AppLocale): Promise<void> {
  const wrapper = mount(
    defineComponent({
      setup() {
        useI18n({ useScope: 'global' }).locale.value = locale
        return () => null
      },
    }),
  )
  wrapper.unmount()
  await nextTick()
}
