import { config } from '@vue/test-utils'
import { createPinia, getActivePinia, getStores, setActivePinia } from 'pinia'
import { afterEach, beforeEach } from 'vitest'
import { createOnyx } from 'sit-onyx'

import { createAppI18n } from '@/i18n'

/**
 * Global test setup, mirroring `main.ts`: register vue-i18n (fixed to English so
 * assertions don't depend on the machine's language) and the onyx plugin for every
 * mounted component. CSS is not processed in tests (Vitest default), so the onyx
 * stylesheets are not imported here.
 */
const i18n = createAppI18n('en-US')

config.global.plugins.push(i18n, createOnyx({ i18n: { locale: i18n.global.locale } }))

/**
 * Every test starts with a fresh Pinia and empty localStorage, so favorites never leak between
 * tests. Components find the store through the active Pinia without registering a plugin.
 */
beforeEach(() => {
  localStorage.clear()
  setActivePinia(createPinia())
})

/** Dispose every store after each test, so store side effects (e.g. the favorites tab-sync listener) don't leak. */
afterEach(() => {
  // A test may switch the language; switch back so the next test sees English again.
  i18n.global.locale.value = 'en-US'

  const pinia = getActivePinia()
  if (pinia) for (const store of getStores(pinia)) store.$dispose()
})
