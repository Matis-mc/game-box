<template >
    <div class="jeux-video-list-item">
        <h3>{{ jeuVideo.titre }}</h3>
        <EnumItem :enumValue="jeuVideo.genre" />
        <p>{{ jeuVideo.plateforme }} - {{ jeuVideo.langue }}</p>
        <p>{{ jeuVideo.complet }}</p>
        <p>{{ jeuVideo.condition }}</p>
        <p v-if="jeuVideo.description">Description: {{ jeuVideo.description }}</p>
    </div>
</template>

<script setup lang="ts">
import { JeuVideo } from '@/model/JeuVideo.ts'  
import EnumItem from '@/components/ui/EnumItem.vue'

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
  background-color: var(--color-background-surface);
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  display: grid;
  grid-template-columns: 1fr;
}

h3, p {
  margin: 0;
}

</style>