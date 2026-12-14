<template>
    <TriJeuxVideo :games="jeuVideoStore.games" @sorted="sortedGames = $event" />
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
import { ref } from 'vue';
import JeuxVideoListItem from './JeuxVideoListItem.vue' 
import TriJeuxVideo from './TriJeuxVideo.vue'
import type { JeuVideo } from '@/model/JeuVideo'

const jeuVideoStore = useJeuVideoStore();
const sortedGames = ref<JeuVideo[]>([]);
const emit = defineEmits<{
    'select-game': [game: JeuVideo]
}>()

</script>

<style scoped>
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