<script setup lang="ts">
import { computed } from 'vue'
import Chart from '@/components/ui/Chart.vue'
import type { JeuVideo } from '@/model/JeuVideo'
import { useJeuVideoStore } from '@/stores/jeuVideoStore'

const jeuVideoStore = useJeuVideoStore()

function compterPar(categorie: (jeu: JeuVideo) => string) {
  const repartition = new Map<string, number>()

  for (const jeu of jeuVideoStore.games) {
    const valeur = categorie(jeu)
    repartition.set(valeur, (repartition.get(valeur) ?? 0) + 1)
  }

  return repartition
}

const jeuxParGenre = computed(() => compterPar((jeu) => jeu.genre))
const jeuxParPlateforme = computed(() => compterPar((jeu) => jeu.plateforme))
</script>

<template>
  <section class="repartition" aria-label="Répartition de la collection de jeux vidéo">
    <article class="repartition__panel">
      <h2 class="repartition__title">Répartition par genre</h2>
      <Chart :data="jeuxParGenre" />
    </article>

    <article class="repartition__panel">
      <h2 class="repartition__title">Répartition par plateforme</h2>
      <Chart :data="jeuxParPlateforme" />
    </article>
  </section>
</template>

<style scoped>
.repartition {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.5rem;
  width: 100%;
  margin-top: 10vh;
}

.repartition__panel {
  min-width: 0;
  padding: 1.5rem;
  border-radius: 0.75rem;
  background-color: var(--surface-niveau-2);
  box-shadow: var(--box-shadow);
}

.repartition__title {
  margin: 0 0 1rem;
  color: var(--item-niveau-1);
  font-size: 1.25rem;
  text-align: center;
}

@media (max-width: 48rem) {
  .repartition {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
