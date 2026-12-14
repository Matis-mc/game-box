import { computed, ref, watch } from 'vue'
import { defineStore } from 'pinia'
import { AUTH_STORAGE_KEY } from '@/config'
import { httpService } from '@/services/http'

export interface User {
  id: string | number
  username: string,
  nom: string,
  prenom :string
}

function loadUser(): User | null {
  try {
    const raw = localStorage.getItem(AUTH_STORAGE_KEY)
    return raw ? (JSON.parse(raw) as User) : null
  } catch {
    return null
  }
}

export const useAuthStore = defineStore('auth', () => {
  const user = ref<User | null>(loadUser())
  const isLoggedIn = computed(() => user.value !== null)

  // Persistance : le store est la source de vérité, localStorage en est le miroir.
  watch(
    user,
    (value) => {
      if (value) localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(value))
      else localStorage.removeItem(AUTH_STORAGE_KEY)
    },
    { deep: true },
  )

  /** Contrat attendu : POST /auth/login { username, password } -> { id, username } */
  async function login(username: string, password: string) {
    user.value = await httpService.loginUser(username, password).then((response) => {
      const userData = response as User
      return userData
    })
    .catch((error) => {
      console.error('Login failed:', error)
      throw error
    });
  }

  async function register(prenom: string, nom: string, username: string, password: string) {
    user.value = await httpService.registerUser(prenom, nom, username, password).then((response) => {
      const userData = response as User
      return userData
    })
    .catch((error) => {
      console.error('Registration failed:', error)
      throw error
    });
  }

  function logout() {
    user.value = null
  }

  return { user, isLoggedIn, register,login, logout }
})
