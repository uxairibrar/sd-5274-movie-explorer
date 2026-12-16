import '@fontsource-variable/source-sans-3'
import 'sit-onyx/style.css'
import 'sit-onyx/global.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { createOnyx } from 'sit-onyx'

import App from './App.vue'
import router from './router'

const app = createApp(App)

app.use(createPinia())
app.use(router)
app.use(createOnyx({ router }))

app.mount('#app')
