<template>
    <div class="list-controls">
        <FilterSelect
            :items="jeuVideoStore.games"
            :options="platformOptions"
            :filter="filterByPlatform"
            label=""
            @filtered="filteredGames = $event"
        />
        <TriJeuxVideo :games="filteredGames" @sorted="sortedGames = $event" />
    </div>
    <div v-if="visibleGames.length === 0">
        <p class="empty-message">Aucun jeu vidéo trouvé.</p>
    </div>
    <div class="jeux-video-list-items">
        <div class="etagere"></div>
      <JeuxVideoListItem
        v-for="jeuVideo in visibleGames"
        :key="jeuVideo.id ?? `${jeuVideo.titre}-${jeuVideo.plateforme}-${jeuVideo.dateAjout}`"
        :jeuVideo="jeuVideo"
        @select="emit('select-game', $event)"
        @delete="handleDelete"
        />
    </div>
    <div class="jeux-video-cards">
        <div
        v-for="jeuVideo in visibleGames"
        :key="jeuVideo.id ?? `${jeuVideo.titre}-${jeuVideo.plateforme}-${jeuVideo.dateAjout}`"
        class="jeu-video-card-container"
        >
            <JeuVideoCard :jeu-video="jeuVideo" />
        </div>
    </div>
</template>

<script setup lang="ts">

import { useJeuVideoStore } from '@/stores/jeuVideoStore.ts';
import { computed, ref } from 'vue';
import JeuxVideoListItem from './JeuxVideoListItem.vue' 
import JeuVideoCard from './JeuVideoCard.vue'
import TriJeuxVideo from './TriJeuxVideo.vue'
import FilterSelect from '@/components/ui/FilterSelect.vue'
import type { JeuVideo } from '@/model/JeuVideo'

const jeuVideoStore = useJeuVideoStore();

const filteredGames = ref<JeuVideo[]>([]);
const sortedGames = ref<JeuVideo[]>([]);

const visibleGames = computed(() => sortedGames.value.filter((game) => !game.deleted));
const platformOptions = computed(() => [
    { label: 'Toutes', value: '' },
    ...Array.from(new Set(jeuVideoStore.games.map((game) => game.plateforme)))
        .sort((first, second) => first.localeCompare(second, 'fr', { sensitivity: 'base' }))
        .map((platform) => ({ label: platform, value: platform }))
]);

async function handleDelete(game: JeuVideo) {
    await jeuVideoStore.deleteGame(game)
}

function filterByPlatform(game: JeuVideo, platform: string): boolean {
    return game.plateforme === platform;
}

const emit = defineEmits<{
    'select-game': [game: JeuVideo]
}>()

</script>

<style scoped>
.list-controls {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-inline: 8px;
}

.empty-message {
  text-align: center;
  font-family: var(--videogame-label-font);
  color: var(--item-niveau-2);
}

.list-controls :deep(.filter-select),
.list-controls :deep(.sort-select) {
  flex: 1;
  width: auto;
  padding: 0;
  margin-bottom: 5px;
}

.list-controls :deep(.filter-select) {
  justify-content: flex-start;
}

@media (max-width: 700px) {
  .jeux-video-list-items {
    display: flex;
    height: 100%;
    flex-direction: column;
    box-shadow : var(--box-shadow);
    flex-direction: column-reverse;
  }

  .jeux-video-cards {
    display: none;
  }

  .etagere {
    left: 0px;
    right: 0px;
    bottom: 120px;
    height: 24px;
    background: rgb(185, 130, 79);
    border-top: 4px solid rgb(224, 173, 116);
    border-bottom: 6px solid rgb(110, 69, 38);
    box-sizing: border-box;
  }

  .jeux-video-list-items > .jeux-video-list-item-wrapper:nth-child(even) {
    transform: translateX(2px);
  }

  .jeux-video-list-items > .jeux-video-list-item-wrapper:nth-child(odd) {
    transform: translateX(-2px);
  }
}

@media (min-width: 701px) {
  .jeux-video-list-items {
    display: none;
  }

  .jeux-video-cards {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(min(100%, 220px), 1fr));
    gap: 16px;
    padding: 8px;
  }

  .jeu-video-card-container {
    display: grid;
    min-width: 0;
    min-height: 0;
    aspect-ratio: 3 / 4;
  }

  .jeu-video-card-container :deep(.jeu-video-card) {
    width: 100%;
    height: 100%;
    max-height: 100%;
    min-height: 0;
    box-sizing: border-box;
  }
}
</style>