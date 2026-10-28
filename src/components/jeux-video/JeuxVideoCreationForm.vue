<template>
    <form class = "jv-form" @submit.prevent="submitForm">
        <div class="form-group">
            <label for="titre">Titre</label>
            <input type="text" id="titre" v-model="jeuxVideo.titre" required />
        </div>
        <div class="form-group">
            <SelectBox
                v-model="jeuxVideo.plateforme"
                :options="Object.values(Console).map(p => ({ label: p, value: p }))"
                label="Plateforme"
                placeholder="Sélectionnez une plateforme"
            />
        </div>
        <div class="form-group">
            <SelectBox
                v-model="jeuxVideo.genre"
                :options="Object.values(Genre).map(p => ({ label: p, value: p }))"
                label="Genre"
                placeholder="Sélectionnez un genre"
            />
        </div>
        <div class="form-group">
            <label for="Completude">Complet</label>
            <PushButtonList
                v-model="jeuxVideo.complet"
                :buttons="Object.values(Completude)"
                label="Completude"
            />
        </div>
        <div class="form-group">
            <label for="Condition">Condition</label>
            <PushButtonList
                v-model="jeuxVideo.condition"
                :buttons="Object.values(Condition)" 
                label="Condition"
            />
        </div>
        <div class="form-group">
            <label for="langue">Langue</label>
            <PushButtonList
                v-model="jeuxVideo.langue"
                :buttons="['Français', 'Anglais', 'Autre']" 
                label="Langue"
            />
        </div>
        
        <button class="submit-button" type="submit" :disabled="submitting">
            {{ submitting ? 'Envoi…' : 'Envoyer' }}
        </button> 
        
        
        </form>"
    
</template>

<script setup lang="ts">
import { Genre } from '@/model/enum/Genre.ts'
import { Completude } from '@/model/enum/Completude'
import { Condition } from '@/model/enum/Condition'
import { reactive, ref } from 'vue'
import SelectBox from '../ui/SelectBox.vue'
import { Console } from '@/model/enum/Console'
import PushButtonList from '../ui/PushButtonList.vue'


interface JeuxVideoFormData {
  titre: string
  plateforme: string
  langue: string
  complet: Completude
  condition: Condition
  description: string
  genre: Genre
}

const jeuxVideo = reactive<JeuxVideoFormData>({
  titre: '',
  plateforme: '',
  langue: '',
  complet: Completude.COMPLET,
  condition: Condition.COMME_NEUF,
  description: '',
  genre: Genre.AUTRE,
})

const submitting = ref(false);

function validateForm(): boolean {
  // Logique de validation du formulaire
  // Retourne true si le formulaire est valide, sinon false
  return true
}



function submitForm() {
  if (validateForm()) {
    // Logique pour soumettre le formulaire
    console.log('Form data:', jeuxVideo)
  } else {
    console.log('Form is invalid')
  }
  console.log('Form submitted');
}

</script>

<style scoped>

.jv-form {
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 16px;
  border: 1px solid var(--color-border);
  border-radius: 8px;
  background-color: var(--color-background-subtle);
  align-items: center;
  width: 50%;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

submit-button {
  padding: 10px 16px;
  border: none;
  border-radius: 4px;
  background-color: var(--color-primary);
  color: var(--color-text-on-primary);
  cursor: pointer;
}

</style>