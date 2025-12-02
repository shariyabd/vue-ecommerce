import './assets/css/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'
import { useOrderStore } from './stores/order'

const app = createApp(App)
const pinia = createPinia()

app.use(pinia)
app.use(router)

const orderStore = useOrderStore()
orderStore.loadFromLocalStorage()

app.mount('#app')