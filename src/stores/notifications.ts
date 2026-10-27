import { ref } from 'vue'
import { defineStore } from 'pinia'

export const useNotificationStore = defineStore('notifications', () => {
  const message = ref<string | null>(null)
  let timer: ReturnType<typeof setTimeout> | undefined

  function clear() {
    message.value = null
  }

  function show(text: string, duration = 5000) {
    message.value = text
    clearTimeout(timer)
    timer = setTimeout(clear, duration)
  }

  return { message, show, clear }
})
