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
    <div class="jeux-video-list">
        <JeuxVideoListItem
        v-for="jeuVideo in sortedGames"
        :key="jeuVideo.id"
        :jeuVideo="jeuVideo"
        @select="emit('select-game', $event)"
        />
    </div>
    <div v-if="jeuVideoStore.games.length === 0">
        <p>Aucun jeu vidéo trouvé.</p>
    </div>
</template>

<script setup lang="ts">

import { useJeuVideoStore } from '@/stores/jeuVideoStore.ts';
import { computed, ref } from 'vue';
import JeuxVideoListItem from './JeuxVideoListItem.vue' 
import TriJeuxVideo from './TriJeuxVideo.vue'
import FilterSelect from '@/components/ui/FilterSelect.vue'
import type { JeuVideo } from '@/model/JeuVideo'

const jeuVideoStore = useJeuVideoStore();
const filteredGames = ref<JeuVideo[]>([]);
const sortedGames = ref<JeuVideo[]>([]);
const platformOptions = computed(() => [
    { label: 'Toutes les plateformes', value: '' },
    ...Array.from(new Set(jeuVideoStore.games.map((game) => game.plateforme)))
        .sort((first, second) => first.localeCompare(second, 'fr', { sensitivity: 'base' }))
        .map((platform) => ({ label: platform, value: platform }))
]);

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
  .jeux-video-list {
    display: flex;
    flex-direction: column;
    margin: 8px;
    border-radius: 15px;
    background-color: var(--surface-niveau-2);
    box-shadow : var(--box-shadow)
  }
}

@media (min-width: 701px) {
  .jeux-video-list {
    width: 100%;
    align-content: space-around;
    display: flex;
    flex-wrap: wrap;
    padding: 8px;
  }
}
</style>