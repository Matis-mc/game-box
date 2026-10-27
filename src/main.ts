import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'

import { useNotificationStore } from './stores/notifications'
import './styles/palette.css'
import './styles/tokens.css'
import './styles/base.css'

const app = createApp(App)
app.use(createPinia())
app.use(router)

// Gestion d'erreurs HTTP centralisée
const notifications = useNotificationStore()


app.mount('#app')
