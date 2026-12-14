<script setup lang="ts">
import RepartitionComponent from '@/components/statistiques/RepartitionComponent.vue'
</script>

<template>
  <main class="statistique-view">
    <h1 class="statistique-view__title">Statistiques de ma collection</h1>
    <RepartitionComponent />
  </main>
</template>

<style scoped>
.statistique-view {
  display: flex;
  min-height: 100vh;
  flex-direction: column;
  gap: 1.5rem;
  padding: 2rem;
  background-color: var(--color-background);
}

.statistique-view__title {
  margin: 0;
  color: var(--item-niveau-1);
  text-align: center;
}

@media (max-width: 30rem) {
  .statistique-view {
    padding: 1rem;
  }
}
</style>
