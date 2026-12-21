<template >
    <div
      class="jeux-video-list-item"
      role="button"
      tabindex="0"
      :aria-label="`Afficher la fiche de ${jeuVideo.titre}`"
      aria-haspopup="dialog"
      @click="openDetails"
      @keydown.enter="openDetails"
      @keydown.space.prevent="openDetails"
    >
        <div class="genre-div">
          <EnumItem :enumValue="jeuVideo.genre" :display="false"/>
        </div>
        <div class="info-div" >
          <div class="titre-div">
            <h3 class="titre">{{ jeuVideo.titre }}</h3>
          </div>
          <div class="evaluation-div">
            <p class="plateforme">{{ jeuVideo.plateforme }}</p>
            <EnumItem class="langue" :enumValue="jeuVideo.langue" :display=false />
            <div class="condition-div">
              <img :src="`/assets/icons/enum/${jeuVideo.condition.toLowerCase()}.png`" alt="Icon" class="condition-img" />
            </div>
          </div>
        </div>
        <div v-if="!isComplet" class = "deux-colonnes">
          <p class="complet">{{ jeuVideo.complet }}</p>
        </div>
        <p v-if="jeuVideo.description">Description: {{ jeuVideo.description }}</p>
    </div>
</template>

<script setup lang="ts">
import type { JeuVideo } from '@/model/JeuVideo.ts'
import EnumItem from '@/components/ui/EnumItem.vue'
import { computed } from 'vue';

const props = defineProps<{
  jeuVideo: JeuVideo
}>()

const emit = defineEmits<{
  select: [jeuVideo: JeuVideo]
}>()

const isComplet = computed(() => {
  return props.jeuVideo.complet === 'Complet';
});

function openDetails() {
  emit('select', props.jeuVideo)
}

</script>

<style scoped>  

.jeux-video-list-item {
  display: flex;
  flex-direction: row;
  width: 100%;
  box-sizing: border-box;
  padding:8px 16px;
  background-color: var(--surface-niveau-2);
  border-radius: 12px;
  cursor: pointer;
}

h3, p {
  margin: 0;
}

.titre-div{
  display: flex;
  align-items: center;
  min-width: 0;
}

.genre-div{
  display: flex;
  align-items: center;
  margin-right: 10px;
}

.info-div{
  display: flex;
  flex-direction: column;
  flex: 1;
  min-width: 0;
}

.evaluation-div{
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  justify-items: center;
  text-align: center;
  margin-top: 5px;
}

.condition-div {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
}

.condition-img {
  height: 24px;
  border-radius: 15px;
  border: 3px solid var(--color-border-yellow);
  padding: 4px;
}


.titre {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  text-transform: uppercase;
  white-space: nowrap;
  font-size: var(--font-pixel-size);
  font-weight: bold;
  font-family: var(--font-pixel);
}

</style>