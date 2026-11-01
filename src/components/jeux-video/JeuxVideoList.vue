<template>
    <div class="jeux-video-list">
        <JeuxVideoListItem
        v-for="jeuVideo in jeuVideoStore.games"
        :key="jeuVideo.id"
        :jeuVideo="jeuVideo as any"
        />
    </div>
    <div v-if="jeuVideoStore.games.length === 0">
        <p>Aucun jeu vidéo trouvé.</p>
    </div>
</template>

<script setup lang="ts">

import { useJeuVideoStore } from '@/stores/jeuVideoStore.ts';
import JeuxVideoListItem from './JeuxVideoListItem.vue' 
import type { JeuVideo } from '@/model/JeuVideo.ts';

const jeuVideoStore = useJeuVideoStore();

console.log('JeuxVideoList.vue: jeuVideoStore.games:', jeuVideoStore.games);

</script>

<style scoped>

.jeux-video-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 16px;
}

</style>