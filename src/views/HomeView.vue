<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import PushButtonList from '@/components/ui/PushButtonList.vue'
import SelectBox from '@/components/ui/SelectBox.vue'
import { computed, h, ref } from 'vue'
import SearchBar from '@/components/ui/SearchBar.vue'
import JeuxVideoCreationForm from '@/components/jeux-video/JeuxVideoCreationForm.vue'
import JeuxVideoList from '@/components/jeux-video/JeuxVideoList.vue'
import SearchJeuxVideo from '@/components/jeux-video/SearchJeuxVideo.vue'
import CardModal from '@/components/ui/CardModal.vue'
import JeuVideoCard from '@/components/jeux-video/JeuVideoCard.vue'
import type { JeuVideo } from '@/model/JeuVideo'

const platforms = ['steam', 'playstation', 'xbox', 'nintendo', 'epic games']
const auth = useAuthStore()
const router = useRouter()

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

function openGameCard(game: JeuVideo) {
  selectedGame.value = game
  activeModal.value = 'game'
}

async function logout() {
  auth.logout()
  await router.push({ name: 'login' })
}

</script>

<template>
  <main class="page">
    
    <div class = "title-div">
      <img :src="`/assets/icons/titre/titre_complet.png`" alt="GameBox" class="titre-img" />
    </div>

    <SearchJeuxVideo class="search-div" @select-game="openGameCard" />

    <CardModal v-model:open="isModalOpen">
      <JeuxVideoCreationForm v-if="activeModal === 'creation'" />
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
  bottom: 20px;
  right: 20px;
  padding: 10px 20px;
  background-color: var(--item-niveau-1);
  color: white;
  border: none;
  border-radius: 50px;
  cursor: pointer;

  img {
    width: 24px;
    height: 24px;
  }

}

.title-div {
  position: fixed;
  display: flex;
  align-items: center;
  margin-top: 3px;
  width: 100%;
  height:10%;
  img{
    width: 100%;
  }
}

@media (max-width: 700px) {
  .search-div {
    position: fixed;
    display: flex;
    flex-direction: column;
    justify-content: center;
    margin-top: 15%;
    padding: 0 0 10px 10px;
    z-index: 100;
  }
}

@media (min-width: 701px) {
  .search-div {
    position: fixed;
    display: flex;
    flex-direction: column;
    justify-content: center;
    margin-top: 5%;
    padding: 0 0 10px 10px;
    z-index: 100;
  }
}

.jeux-video-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-top: 120px;
  z-index: 1;
  padding:0;
  width: 100%;
}

</style>
