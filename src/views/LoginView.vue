<script setup lang="ts">
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const auth = useAuthStore()
const router = useRouter()
const route = useRoute()

const isRegistering = ref(false)

const username = ref('')
const password = ref('')
const prenom = ref('')
const nom = ref('')

const error = ref<string | null>(null)
const loading = ref(false)

async function submit() {
  error.value = null
  loading.value = true
  try {
    await auth.login(username.value, password.value)
    const redirect = typeof route.query.redirect === 'string' ? route.query.redirect : '/'
    await router.push(redirect)
  } catch (e) {
    error.value = 'Connexion impossible.'
  } finally {
    loading.value = false
  }
}

async function register() {
  error.value = null
  loading.value = true
  try {
    await auth.register(prenom.value, nom.value, username.value, password.value)
    const redirect = typeof route.query.redirect === 'string' ? route.query.redirect : '/'
    await router.push(redirect)
  } catch (e) {
    error.value = 'Inscription impossible.'
  } finally {
    loading.value = false
  }
}

</script>

<template>
  <main class="page narrow">
    <button v-if="!isRegistering" @click="isRegistering = true">S'inscrire</button>
    <div v-if="!isRegistering" class="connection-div">
      <h1>Connexion</h1>
      <form class="stack" @submit.prevent="submit">
        <label>
          Identifiant
          <input v-model.trim="username" autocomplete="username" required />
        </label>
        <label>
          Mot de passe
          <input v-model="password" type="password" autocomplete="current-password" required />
        </label>
        <p v-if="error" class="error" role="alert">{{ error }}</p>
        <button type="submit" :disabled="loading">
          {{ loading ? 'Connexion…' : 'Se connecter' }}
        </button>
      </form>
    </div>
    <div v-if="isRegistering" class="register-div">
      <h1>Inscription</h1>
      <form class="stack" @submit.prevent="register">
        <label>
          Prenom
          <input v-model.trim="prenom" autocomplete="prenom" required />
        </label>
        <label>
          Nom
          <input v-model.trim="nom" autocomplete="nom" required />
        </label>  
        <label>
            Identifiant
            <input v-model.trim="username" autocomplete="username" required />
          </label>
          <label>
            Mot de passe
            <input v-model="password" type="password" autocomplete="current-password" required />
          </label>
        <p v-if="error" class="error" role="alert">{{ error }}</p>
        <button type="submit" :disabled="loading">
          {{ loading ? 'Inscription…' : 'S\'inscrire' }}
        </button>
      </form>
    </div>
  </main>
</template>
