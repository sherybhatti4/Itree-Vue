import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap-vue-next/dist/bootstrap-vue-next.css'
import { createBootstrap } from 'bootstrap-vue-next'
import '../src/Scss/App.scss'

const app = createApp(App)

app.use(router)
app.use(createBootstrap()) // ⬅️ this replaces app.use(BootstrapVueNext)
app.mount('#app')