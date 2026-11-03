<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import PushButtonList from '@/components/ui/PushButtonList.vue'
import SelectBox from '@/components/ui/SelectBox.vue'
import { h, ref } from 'vue'
import SearchBar from '@/components/ui/SearchBar.vue'
import JeuxVideoCreationForm from '@/components/jeux-video/JeuxVideoCreationForm.vue'
import JeuxVideoList from '@/components/jeux-video/JeuxVideoList.vue'
import SearchJeuxVideo from '@/components/jeux-video/SearchJeuxVideo.vue'

const auth = useAuthStore()
const router = useRouter()

const isEditing = ref(false)

async function logout() {
  auth.logout()
  await router.push({ name: 'login' })
}

async function coucou() {
  console.log('coucou')
}

const selectedOption = ref('');

const searchQuery = ref('');

</script>

<template>
  <main class="page">
    
    <h1>Bienvenue sur GameBox</h1>

    <SearchJeuxVideo/>

    <Teleport to="body">
      <Transition name="modal">
        <div v-if="isEditing" class="overlay">
          <div class="popin">
            <JeuxVideoCreationForm />
            <button @click="isEditing = false">Fermer</button>
          </div>
        </div>
      </Transition>
    </Teleport>

    <div v-if="isEditing">
      <JeuxVideoCreationForm />
    </div>

    <JeuxVideoList/>

    <button class="btn-editing" @click="isEditing = !isEditing">
      {{ isEditing ? 'Annuler' : 'Ajouter un jeu vidéo' }}
    </button>


    <div v-if="false">
      <p>Cette page n'est visible que si un identifiant est présent dans le localStorage.</p>
      <button type="button" @click="logout">Se déconnecter</button>
      <PushButtonList :buttons="['Option 1', 'Option 2', 'Option 3']" />
      <button @click="coucou">Coucou</button>
      <SelectBox
        v-model:selected="selectedOption"
        :options="[
          { label: 'Option A', value: 'A' },
          { label: 'Option B', value: 'B' },
          { label: 'Option C', value: 'C' }
        ]"
        label="Choisissez une option"
        placeholder="Sélectionnez une option"
      />
      <SearchBar
        v-model="searchQuery"
        placeholder="Rechercher..."
      />
    </div>
  </main>
</template>
<style scoped>

.overlay {
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(0, 0, 0, 0.4);
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px); /* Safari */
}

.popin {
  position: relative;
  width: min(90vw, 480px);
  max-height: 90vh;
  overflow-y: auto;
  padding: 2rem;
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
}

.btn-editing {
  position: fixed;
  bottom: 20px;
  right: 20px;
  padding: 10px 20px;
  background-color: var(--color-primary);
  color: white;
  border: none;
  border-radius: 5px;
  cursor: pointer;
}
</style>
