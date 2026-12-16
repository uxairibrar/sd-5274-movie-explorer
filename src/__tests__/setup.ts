import { config } from '@vue/test-utils'
import { createOnyx } from 'sit-onyx'

/**
 * Global test setup: register the onyx plugin for every mounted component,
 * mirroring `main.ts`. CSS is not processed in tests (Vitest default), so the
 * onyx stylesheets are not imported here.
 */
config.global.plugins.push(createOnyx())
