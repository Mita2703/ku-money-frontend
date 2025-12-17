import { createApp } from 'vue'
// import './style.css'
import App from './App.vue'
import '@/styles/index.css'
import { pinia } from '@/stores'
app.use(pinia)



createApp(App).mount('#app')
