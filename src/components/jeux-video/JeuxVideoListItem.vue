<template>
  <div class="jeux-video-list-item-wrapper" @contextmenu.prevent>
    <div
      class="jeux-video-list-item"
      role="button"
      tabindex="0"
      :aria-label="`Afficher la fiche de ${jeuVideo.titre}`"
      aria-haspopup="dialog"
      @click="handleClick"
      @pointerdown="startLongPress"
      @pointerup="clearLongPress"
      @pointerleave="clearLongPress"
      @pointercancel="clearLongPress"
      @keydown.enter="openDetails"
      @keydown.space.prevent="openDetails"
      @keydown.delete.prevent="showDeleteOption = true"
      @keydown.esc="showDeleteOption = false"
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
    <button
      v-if="showDeleteOption"
      ref="deleteButton"
      class="delete-button"
      type="button"
      :aria-label="`Supprimer ${jeuVideo.titre}`"
      @click.stop="deleteGame"
    >
      <img class="delete-icon" src="/assets/icons/poubelle.png" alt="" aria-hidden="true" />
    </button>
  </div>
</template>

<script setup lang="ts">
import type { JeuVideo } from '@/model/JeuVideo.ts'
import EnumItem from '@/components/ui/EnumItem.vue'
import { computed, nextTick, onUnmounted, ref } from 'vue';

const props = defineProps<{
  jeuVideo: JeuVideo
}>()

const emit = defineEmits<{
  select: [jeuVideo: JeuVideo]
  delete: [jeuVideo: JeuVideo]
}>()

const showDeleteOption = ref(false)
const deleteButton = ref<HTMLButtonElement | null>(null)
let longPressTimer: ReturnType<typeof setTimeout> | null = null
let suppressNextClick = false

const isComplet = computed(() => {
  return props.jeuVideo.complet === 'Complet';
});

function startLongPress(event: PointerEvent) {
  if (event.pointerType === 'mouse' && event.button !== 0) {
    return
  }

  clearLongPress()
  suppressNextClick = false
  longPressTimer = setTimeout(() => {
    showDeleteOption.value = true
    suppressNextClick = true
    void nextTick(() => deleteButton.value?.focus())
  }, 600)
}

function clearLongPress() {
  if (longPressTimer !== null) {
    clearTimeout(longPressTimer)
    longPressTimer = null
  }
}

function handleClick() {
  if (suppressNextClick) {
    suppressNextClick = false
    return
  }

  openDetails()
}

function openDetails() {
  emit('select', props.jeuVideo)
}

function deleteGame() {
  showDeleteOption.value = false
  emit('delete', props.jeuVideo)
}

onUnmounted(clearLongPress)

</script>

<style scoped>
.jeux-video-list-item-wrapper {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.jeux-video-list-item {
  display: flex;
  flex-direction: row;
  flex: 1;
  width: 100%;
  box-sizing: border-box;
  padding:8px 16px;
  background-color: var(--surface-niveau-2);
  border-radius: 12px;
  cursor: pointer;
}

.delete-button {
  border: 0;
  border-radius: 0.5rem;
  padding: 0.5rem 0.75rem;
  background-color: var(--surface-niveau-1-clear);
  color: var(--item-niveau-1);
  cursor: pointer;
}

.delete-icon {
  width: 16px;
  height: 16px;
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