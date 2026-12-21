<template>
  <nav v-if="showMenu" class="view-switch-menu" aria-label="Navigation principale">
    <RouterLink
      :to="{ name: 'home' }"
      class="view-switch-menu__link"
      aria-label="Liste des jeux"
    >
      <img src="/assets/icons/dvd.png" alt="" />
    </RouterLink>
    <RouterLink
      :to="{ name: 'statistiques' }"
      class="view-switch-menu__link"
      aria-label="Statistiques"
    >
      <img src="/assets/icons/statistiques.png" alt="" />
    </RouterLink>
  </nav>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const showMenu = computed(() => route.name === 'home' || route.name === 'statistiques')
</script>

<style scoped>
.view-switch-menu {
  position: fixed;
  z-index: 1200;
  bottom: 1rem;
  left: 50%;
  display: flex;
  align-items: center;
  gap: 0.25rem;
  padding: 0.375rem;
  border: 1px solid var(--surface-niveau-1-dark);
  border-radius: 999px;
  background-color: var(--surface-niveau-2);
  box-shadow: var(--box-shadow);
  transform: translateX(-50%);
}

.view-switch-menu__link {
  display: grid;
  width: 2.75rem;
  height: 2.75rem;
  place-items: center;
  border-radius: 50%;
}

.view-switch-menu__link:hover {
  background-color: var(--surface-niveau-1);
}

.view-switch-menu__link.router-link-exact-active {
  background-color: var(--surface-niveau-1);
}

.view-switch-menu__link img {
  width: 1.5rem;
  height: 1.5rem;
  object-fit: contain;
}
</style>
