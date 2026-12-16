import { config } from '@vue/test-utils'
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
