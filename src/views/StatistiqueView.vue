<script setup lang="ts">
import AppHeader from '@/components/header/AppHeader.vue'
import RepartitionComponent from '@/components/statistiques/RepartitionComponent.vue'
</script>

<template>
  <main class="statistique-view">
    <AppHeader />
    <RepartitionComponent class="statistique-view__repartition" />
  </main>
</template>

<style scoped>
.statistique-view {
  display: flex;
  min-height: 100vh;
  flex-direction: column;
  gap: 1.5rem;
  background-color: var(--color-background);
}

.statistique-view__repartition {
  padding: 0 1rem 1rem;
}

</style>
