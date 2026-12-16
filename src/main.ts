import '@fontsource-variable/source-sans-3'
import 'sit-onyx/style.css'
import 'sit-onyx/global.css'

import { createApp, watchEffect } from 'vue'
import { createPinia } from 'pinia'
import { createOnyx } from 'sit-onyx'
import onyxDeDE from 'sit-onyx/locales/de-DE.json'

import App from './App.vue'
import { createAppI18n } from './i18n'
import router from './router'

const app = createApp(App)
const i18n = createAppI18n()

app.use(createPinia())
app.use(router)
app.use(i18n)
app.use(
  createOnyx({
    router,
    // onyx follows the app's locale; English is built in, German is registered here.
    i18n: { locale: i18n.global.locale, messages: { 'de-DE': onyxDeDE } },
  }),
)

// Keep <html lang> in sync with the active locale (screen readers, hyphenation).
watchEffect(() => {
  document.documentElement.lang = i18n.global.locale.value
})

app.mount('#app')
