<script setup lang="ts">
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const auth = useAuthStore()
const router = useRouter()
const route = useRoute()

const isRegistering = ref(false)
const showPassword = ref(false)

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
  <main class="auth-page">
    <div class="auth-content">
      <header class="brand">
        <img
          class="brand-art"
          src="/pwa-512x512.png"
          alt="Pile de jeux vidéo en pixel art"
        />
        <h1 class="brand-title">
          <img src="/assets/icons/titre/titre_complet.png" alt="GAMEBOX" />
        </h1>
        <p class="tagline">Votre collection, empilée.</p>
      </header>

      <section v-if="!isRegistering" class="auth-panel" aria-label="Connexion">
        <form class="auth-form" @submit.prevent="submit">
          <div class="field-group">
            <label for="login-username">Nom d'utilisateur</label>
            <input
              id="login-username"
              v-model.trim="username"
              autocomplete="username"
              placeholder="Ex. : retro_gamer"
              required
            />
          </div>
          <div class="field-group">
            <label for="login-password">Mot de passe</label>
            <div class="password-control">
              <input
                id="login-password"
                v-model="password"
                :type="showPassword ? 'text' : 'password'"
                autocomplete="current-password"
                required
              />
              <button
                class="visibility-toggle"
                type="button"
                :aria-controls="'login-password'"
                @click="showPassword = !showPassword"
              >
                {{ showPassword ? 'MASQUER' : 'AFFICHER' }}
              </button>
            </div>
            <p v-if="error" class="error" role="alert">{{ error }}</p>
          </div>
          <button class="primary-button" type="submit" :disabled="loading">
            {{ loading ? 'Connexion…' : 'Se connecter' }}
          </button>
          <button class="secondary-button" type="button" @click="isRegistering = true">
            S'inscrire
          </button>
        </form>
      </section>

      <section v-if="isRegistering" class="auth-panel" aria-label="Inscription">
        <form class="auth-form" @submit.prevent="register">
          <div class="field-group">
            <label for="register-first-name">Prenom</label>
            <input
              id="register-first-name"
              v-model.trim="prenom"
              autocomplete="prenom"
              required
            />
          </div>
          <div class="field-group">
            <label for="register-last-name">Nom</label>
            <input id="register-last-name" v-model.trim="nom" autocomplete="nom" required />
          </div>
          <div class="field-group">
            <label for="register-username">Nom d'utilisateur</label>
            <input
              id="register-username"
              v-model.trim="username"
              autocomplete="username"
              placeholder="Ex. : retro_gamer"
              required
            />
          </div>
          <div class="field-group">
            <label for="register-password">Mot de passe</label>
            <div class="password-control">
              <input
                id="register-password"
                v-model="password"
                :type="showPassword ? 'text' : 'password'"
                autocomplete="current-password"
                required
              />
              <button
                class="visibility-toggle"
                type="button"
                :aria-controls="'register-password'"
                @click="showPassword = !showPassword"
              >
                {{ showPassword ? 'MASQUER' : 'AFFICHER' }}
              </button>
            </div>
            <p v-if="error" class="error" role="alert">{{ error }}</p>
          </div>
          <button class="primary-button" type="submit" :disabled="loading">
            {{ loading ? 'Inscription…' : "S'inscrire" }}
          </button>
          <button class="secondary-button" type="button" @click="isRegistering = false">
            Retour à la connexion
          </button>
        </form>
      </section>
    </div>
  </main>
</template>

<style scoped>
.auth-page {
  --fond: #0f2a24;
  --papier: #f3efe4;
  --encre: #17202a;
  --contour: #061512;
  --jaune: #ffd23f;
  --rose: #ff4f8b;
  --turquoise: #19c3c8;
  --bois-clair: #e0ad74;
  --bois: #b9824f;
  --bois-fonce: #6e4526;

  position: relative;
  isolation: isolate;
  display: grid;
  min-height: 100vh;
  min-height: 100svh;
  place-items: center;
  background-color: var(--fond);
  background-image: repeating-linear-gradient(
    90deg,
    transparent 0 31px,
    rgb(255 255 255 / 2.5%) 31px 32px
  );
  color: var(--papier);
  font-family: var(--videogame-label-font);
}

.auth-page::after {
  position: fixed;
  z-index: 0;
  right: 0;
  bottom: 0;
  left: 0;
  height: 36px;
  border-top: 4px solid var(--bois-clair);
  background: var(--bois);
  box-shadow: inset 0 -6px 0 var(--bois-fonce);
  content: '';
  pointer-events: none;
}

.auth-content {
  position: relative;
  z-index: 1;
  width: min(100%, 390px);
  padding: 24px 24px 68px;
}

.brand {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}

.brand-art {
  display: block;
  width: 160px;
  height: 160px;
  image-rendering: pixelated;
  object-fit: contain;
}

.brand-title {
  width: 100%;
  margin: 8px 0 0;
  line-height: 0;
}

.brand-title img {
  display: block;
  width: 100%;
  max-width: 320px;
  height: auto;
  margin: 0 auto;
}

.tagline {
  margin: 12px 0 24px;
  color: var(--papier);
  font-size: 16px;
}

.auth-form {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.field-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.field-group label {
  color: var(--jaune);
  font-size: 15px;
}

.field-group > input,
.password-control {
  width: 100%;
  height: 52px;
  border: 2px solid var(--contour);
  border-radius: 4px;
  background: var(--papier);
  box-shadow: 3px 3px 0 var(--contour);
  color: var(--encre);
}

.field-group > input,
.password-control input {
  min-width: 0;
  padding: 0 12px;
  font: inherit;
  font-size: 16px;
}

.field-group > input::placeholder {
  color: #62676a;
  opacity: 1;
}

.password-control {
  display: flex;
  align-items: center;
  padding-right: 4px;
}

.password-control input {
  flex: 1;
  height: 100%;
  border: 0;
  border-radius: 2px;
  outline: 0;
  background: transparent;
  color: var(--encre);
}

.password-control:focus-within {
  outline: 3px solid var(--turquoise);
  outline-offset: 3px;
}

.auth-page button {
  display: inline-flex;
  min-height: 54px;
  align-items: center;
  justify-content: center;
  padding: 8px 12px;
  border-radius: 4px;
  font-family: var(--videogame-label-font);
  font-size: 21px;
  font-weight: 700;
  line-height: 1.15;
  text-align: center;
  text-transform: uppercase;
}

.auth-page button:focus-visible,
.field-group > input:focus-visible,
.password-control:focus-within {
  outline: 3px solid var(--turquoise);
  outline-offset: 3px;
}

.auth-page .primary-button {
  border: 2px solid var(--contour);
  background: var(--rose);
  box-shadow: 4px 4px 0 var(--contour);
  color: var(--encre);
}

.auth-page .primary-button:hover:not(:disabled) {
  background: var(--rose);
  transform: translate(-1px, -1px);
}

.auth-page .primary-button:disabled {
  cursor: wait;
  opacity: 0.75;
}

.auth-page .secondary-button {
  border: 2px solid var(--papier);
  background: transparent;
  color: var(--papier);
}

.auth-page .secondary-button:hover {
  background: rgb(243 239 228 / 10%);
}

.auth-page .visibility-toggle {
  min-width: 88px;
  min-height: 44px;
  padding: 4px 8px;
  border: 0;
  background: transparent;
  box-shadow: none;
  color: var(--encre);
  font-size: 14px;
}

.auth-page .visibility-toggle:hover {
  background: rgb(23 32 42 / 8%);
}

.auth-page .error {
  margin: 2px 0 0;
  padding: 8px;
  background: var(--fond);
  color: var(--jaune);
  font-size: 14px;
}

@media (max-height: 700px) {
  .auth-content {
    padding-top: 16px;
    padding-bottom: 56px;
  }

  .brand-art {
    width: 120px;
    height: 120px;
  }

  .tagline {
    margin-bottom: 16px;
  }
}
</style>
