<template >
    <div class="jeux-video-list-item">
        <h3>{{ jeuVideo.titre }}</h3>
        <p>Plateforme: {{ jeuVideo.plateforme }}</p>
        <p>Langue: {{ jeuVideo.langue }}</p>
        <p>Completude: {{ jeuVideo.complet }}</p>
        <p>Condition: {{ jeuVideo.condition }}</p>
        <p v-if="jeuVideo.description">Description: {{ jeuVideo.description }}</p>
        <p>Genre: {{ jeuVideo.genre }}</p>
    </div>
</template>

<script setup lang="ts">
import { JeuVideo } from '@/model/JeuVideo.ts'  

defineProps<{
  jeuVideo: JeuVideo
}>()


</script>

<style scoped>  

.jeux-video-list-item {
  border: 1px solid var(--color-border);
  border-radius: 8px;
  padding: 16px;
  margin-bottom: 16px;
  background-color: var(--color-background-subtle);
}


</style>