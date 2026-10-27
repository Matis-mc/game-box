<script setup lang="ts">
import { useNotificationStore } from '@/stores/notifications'
import ReloadPrompt from '@/components/ReloadPrompt.vue'

const notifications = useNotificationStore()
</script>

<template>
  <RouterView />

  <div v-if="notifications.message" class="toast toast-error" role="alert">
    <span>{{ notifications.message }}</span>
    <button type="button" class="link" @click="notifications.clear">Fermer</button>
  </div>

  <ReloadPrompt />
</template>
