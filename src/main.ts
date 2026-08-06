import { createApp } from 'vue'
import { createPinia } from 'pinia'
import '@/assets/css/reset.css'
import router from './router'
import App from './App.vue'
import 'lib-flexible'
import vant from 'vant'
import 'vant/lib/index.css'

const app = createApp(App)
app.use(router)
app.use(createPinia())
app.use(vant)
app.mount('#app')
