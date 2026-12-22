<template>
  <div class="jeux-video-list-item-wrapper" @contextmenu.prevent>
    <div
      class="jeux-video-list-item"
      role="button"
      tabindex="0"
      :style="{ backgroundColor: platformBackgroundColor }"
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
        <div class="left-div">
          <EnumItem :enumValue="jeuVideo.genre" :display="false" :size="2" />
        </div>
        <div class="central-div" >
            <h3 class="titre">{{ jeuVideo.titre }}</h3>
            <p class="plateforme">{{ Console.labelFor(jeuVideo.plateforme) }}</p>
            <p v-if="!isComplet" class="complet">{{ jeuVideo.complet }}</p>
            <p v-if="jeuVideo.description">Description: {{ jeuVideo.description }}</p>
        </div>
        <div class="right-div">
          <EnumItem class="langue" :enumValue="jeuVideo.langue" :display=false :size="1" />
          <div class="condition-div">
            <img :src="`/assets/icons/enum/${jeuVideo.condition.toLowerCase()}.svg`" alt="Icon" class="condition-img" />
          </div>
        </div>
    </div>
    <button
      v-if="showDeleteOption"
      ref="deleteButton"
      class="delete-button"
      type="button"
      :aria-label="`Supprimer ${jeuVideo.titre}`"
      @click.stop="deleteGame"
    >
      <img class="delete-icon" src="/assets/icons/poubelle.svg" alt="" aria-hidden="true" />
    </button>
  </div>
</template>

<script setup lang="ts">
import type { JeuVideo } from '@/model/JeuVideo.ts'
import EnumItem from '@/components/ui/EnumItem.vue'
import { Console } from '@/model/enum/Console'
import { computed, nextTick, onUnmounted, ref } from 'vue';

const props = defineProps<{
  jeuVideo: JeuVideo
}>()

const emit = defineEmits<{
  select: [jeuVideo: JeuVideo]
  delete: [jeuVideo: JeuVideo]
}>()

const platformBackgroundColor = computed(() =>
  Console.colorFor(props.jeuVideo.plateforme)
)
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
  display: grid;
  grid-template-columns: 1fr 4fr 2fr;
  align-items: center;
  width: 100%;
  box-sizing: border-box;
  background-color: var(--surface-niveau-2);
  border-radius: 6px;
  cursor: pointer;
  border: var(--border);
  margin: 0 15px;
  box-shadow: var(--box-shadow-item);
  font-family: var(--videogame-label-font);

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
  width: 32px;
  height: 32px;
}

h3, p {
  margin: 0;
}

.titre-div{
  display: flex;
  align-items: center;
  min-width: 0;
}

.left-div{
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-left:
  5px;
}

.central-div{
  display: flex;
  flex-direction: column;
  flex: 1;
  min-width: 0;
  padding-left: 5px;
}
.right-div{
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  padding: 10px 0;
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
  font-size: var(--font-size-xl);
  font-weight: bold;
  font-family: var(--videogame-title-font);
}

.plateforme, .complet {
  font-size: var(--font-size-sm);
  font-weight: bold;
  font-family: var(--videogame-label-font);
}

</style>