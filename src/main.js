import { createApp } from 'vue'
import '@mdi/font/css/materialdesignicons.css'
import './main.css'
import vuetify from './plugins/vuetify'
import reveal from './directives/reveal'
import App from './App.vue'

createApp(App).use(vuetify).directive('reveal', reveal).mount('#app')
