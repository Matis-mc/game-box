<script setup lang="ts">
import { ref, watch } from 'vue'
import { useJeuVideoStore } from '@/stores/jeuVideoStore'

const jeuVideoStore = useJeuVideoStore()
const isConnected = ref(false)

watch(
  () => jeuVideoStore.isSync,
  (isSync) => {
    if (isSync) isConnected.value = true
  },
  { immediate: true }
)
</script>

<template>
  <span
    class="server-status"
    role="status"
    :aria-label="isConnected ? 'Sync OK' : 'Sync KO'"
    :title="isConnected ? 'Sync OK' : 'Sync KO'"
  >
    <span
      class="server-status-led"
      :class="{ connected: isConnected }"
      aria-hidden="true"
    />
  </span>
</template>

<style scoped>
.server-status {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
}

.server-status-led {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background-color: var(--color-danger);
  box-shadow: 0 0 0 2px var(--surface-niveau-2);
}

.server-status-led.connected {
  background-color: var(--color-success);
}
</style>
