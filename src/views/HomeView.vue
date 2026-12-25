<script setup lang="ts">
import { computed, ref } from 'vue'
import JeuxVideoCreationForm from '@/components/jeux-video/JeuxVideoCreationForm.vue'
import JeuxVideoList from '@/components/jeux-video/JeuxVideoList.vue'
import SearchJeuxVideo from '@/components/jeux-video/SearchJeuxVideo.vue'
import CardModal from '@/components/ui/CardModal.vue'
import JeuVideoCard from '@/components/jeux-video/JeuVideoCard.vue'
import AppHeader from '@/components/header/AppHeader.vue'
import ServerStatusIndicator from '@/components/ui/ServerStatusIndicator.vue'
import type { JeuVideo } from '@/model/JeuVideo'

type ModalContent = 'creation' | 'game' | null

const activeModal = ref<ModalContent>(null)
const selectedGame = ref<JeuVideo | null>(null)
const isModalOpen = computed({
  get: () => activeModal.value !== null,
  set: (isOpen) => {
    if (!isOpen) activeModal.value = null
  }
})

function openCreationForm() {
  selectedGame.value = null
  activeModal.value = 'creation'
}

function closeCreationForm() {
  activeModal.value = null
}

function openGameCard(game: JeuVideo) {
  selectedGame.value = game
  activeModal.value = 'game'
}

</script>

<template>
  <main class="page">
    <AppHeader />

    <div class="search-div">
      <SearchJeuxVideo class="search-input" @select-game="openGameCard" />
      <ServerStatusIndicator class="connection-indicator" />
    </div>

    <CardModal v-model:open="isModalOpen">
      <JeuxVideoCreationForm
        v-if="activeModal === 'creation'"
        @created="closeCreationForm"
      />
      <JeuVideoCard
        v-else-if="activeModal === 'game' && selectedGame"
        :jeu-video="selectedGame"
      />
    </CardModal>

    <div class="jeux-video-list">
      <JeuxVideoList @select-game="openGameCard" />
    </div>

    <button class="btn-editing" @click="openCreationForm">
      <img :src="'/assets/icons/plus.png'" alt="Ajouter un jeu vidéo" class="btn-editing-icon" />
    </button>
  </main>
</template>
<style scoped>

.page {
  display: flex;
  flex-direction: column;
  align-items: center;
  min-height: 100vh;
  box-sizing: border-box;
  background-color: var(--color-background);
}

.btn-editing {
  position: fixed;
  z-index: 1200;
  bottom: 20px;
  right: 20px;
  padding: 15px 15px;
  background-color: var(--item-niveau-1);
  color: white;
  border: none;
  border-radius: 2px;
  cursor: pointer;
  box-shadow: var(--box-shadow);
  border: var(--border);

  img {
    width: 24px;
    height: 24px;
  }

}

@media (max-width: 700px) {
  .search-div {
    position: fixed;
    display: grid;
    grid-template-columns: minmax(0, 1fr) max-content;
    align-items: center;
    margin-top: 20%;
    z-index: 1000;
    gap: 8px;
  }
}

@media (min-width: 701px) {
  .search-div {
    position: fixed;
    left: 0;
    display: grid;
    grid-template-columns: minmax(0, 1fr) max-content minmax(0, 1fr);
    align-items: center;
    margin-top: 5%;
    padding: 0 0 10px;
    z-index: 100;
  }
}

.search-div {
  box-sizing: border-box;
  width: 100%;
  padding-inline: 16px;
}

.search-input {
  grid-column: 2;
  justify-self: center;
}

.connection-indicator {
  grid-column: 3;
  justify-self: center;
}

@media (max-width: 700px) {
  .search-input {
    grid-column: 1;
    justify-self: stretch;
    width: 100%;
    min-width: 0;
  }

  .search-input :deep(.search-bar) {
    width: 100%;
    box-sizing: border-box;
  }

  .search-input :deep(input) {
    flex: 1;
    min-width: 0;
  }

  .connection-indicator {
    grid-column: 2;
    justify-self: end;
  }
}

.jeux-video-list {
  display: flex;
  flex-direction: column;
  margin-top: 120px;
  z-index: 1;
  padding:0;
  width: 100%;
  height: 100%;
  margin-top: 35%;
  margin-bottom: 100px;
}

</style>
