<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import PushButtonList from '@/components/ui/PushButtonList.vue'
import SelectBox from '@/components/ui/SelectBox.vue'
import { h, ref } from 'vue'
import SearchBar from '@/components/ui/SearchBar.vue'
import JeuxVideoCreationForm from '@/components/jeux-video/JeuxVideoCreationForm.vue'
import JeuxVideoList from '@/components/jeux-video/JeuxVideoList.vue'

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

    <div v-if="isEditing">
      <JeuxVideoCreationForm />
    </div>

    <JeuxVideoList/>

    <button @click="isEditing = !isEditing">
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
