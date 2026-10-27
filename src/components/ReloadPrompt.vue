<script setup lang="ts">
import { useRegisterSW } from 'virtual:pwa-register/vue'

const { offlineReady, needRefresh, updateServiceWorker } = useRegisterSW()

function close() {
  offlineReady.value = false
  needRefresh.value = false
}
</script>

<template>
  <div v-if="offlineReady || needRefresh" class="toast" role="status">
    <span v-if="needRefresh">Une nouvelle version est disponible.</span>
    <span v-else>L'application est prête à fonctionner hors ligne.</span>
    <button v-if="needRefresh" type="button" @click="updateServiceWorker(true)">
      Mettre à jour
    </button>
    <button type="button" class="link" @click="close">Fermer</button>
  </div>
</template>
