<template>
  <article class="jeu-video-card">
    <div class="card-illustration">
      <img
        class="category-image"
        :src="categoryImage"
        :alt="`Icône du genre ${jeuVideo.genre}`"
      />
    </div>

    <h2 class="card-title">{{ jeuVideo.titre }}</h2>

    <dl class="card-properties">
      <div class="property">
        <dt>Genre</dt>
        <dd>{{ jeuVideo.genre }}</dd>
      </div>
      <div class="property">
        <dt>Plateforme</dt>
        <dd>{{ jeuVideo.plateforme }}</dd>
      </div>
      <div class="property">
        <dt>Langue</dt>
        <dd>{{ jeuVideo.langue }}</dd>
      </div>
      <div class="property">
        <dt>Complétude</dt>
        <dd>{{ jeuVideo.complet }}</dd>
      </div>
      <div class="property">
        <dt>Condition</dt>
        <dd>{{ jeuVideo.condition }}</dd>
      </div>
      <div class="property">
        <dt>Date d’ajout</dt>
        <dd>{{ formattedDate }}</dd>
      </div>
      <div v-if="jeuVideo.description" class="property property-description">
        <dt>Description</dt>
        <dd>{{ jeuVideo.description }}</dd>
      </div>
    </dl>
  </article>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { JeuVideo } from '@/model/JeuVideo'

const props = defineProps<{
  jeuVideo: JeuVideo
}>()

const categoryImage = computed(() => {
  const image = props.jeuVideo.genre.toLowerCase() ?? 'autre'
  return `/assets/icons/enum/${image}.svg`
})

const formattedDate = computed(() => {
  const date = new Date(String(props.jeuVideo.dateAjout))
  return Number.isNaN(date.getTime())
    ? 'Date indisponible'
    : new Intl.DateTimeFormat('fr-FR', { dateStyle: 'long' }).format(date)
})
</script>

<style scoped>
.jeu-video-card {
  width: 100%;
  height: 100%;
  max-height: 100%;
  overflow-y: auto;
  padding: 18px;
  border: 5px solid var(--item-niveau-2);
  border-radius: 4px;
  background-color: var(--surface-niveau-1-dark);
  box-shadow: var(--box-shadow-spectacular);
  font-family: var(--videogame-label-font);
}

.card-illustration {
  display: flex;
  min-height: 190px;
  align-items: center;
  justify-content: center;
  border: 2px solid var(--surface-niveau-1-dark);
  border-radius: 4px;
  background-color: var(--surface-niveau-2);
}

.category-image {
  width: min(150px, 40vw);
  max-height: 160px;
  object-fit: contain;
}

.card-title {
  margin: 14px 0;
  padding-bottom: 12px;
  border-bottom: 2px solid var(--item-niveau-2);
  color: var(--surface-niveau-2);
  font-family: var(--videogame-title-font);
  font-size: var(--font-size-xl);
  text-align: center;
  text-transform: uppercase;
  overflow-wrap: anywhere;
}

.card-properties {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
  margin: 0;
}

.property {
  min-width: 0;
  padding: 8px;
  border-radius: 8px;
  background-color: var(--surface-niveau-2);
  overflow-wrap: anywhere;
}

.property dt {
  color: var(--item-niveau-1);
  font-weight: 700;
}

.property dd {
  margin: 4px 0 0;
}

.property-description {
  grid-column: 1 / -1;
}

@media (max-width: 360px) {
  .card-properties {
    grid-template-columns: 1fr;
  }

  .property-description {
    grid-column: auto;
  }
}
</style>
