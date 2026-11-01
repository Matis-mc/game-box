<template>
    <form class = "jv-form" @submit.prevent="submitForm">
        <div class="form-group">
            <label for="titre">Titre</label>
            <input type="text" id="titre" v-model="jeuxVideoForm.titre" required />
        </div>
        <div class="form-group">
            <SelectBox
                v-model="jeuxVideoForm.plateforme"
                :options="Object.values(Console).map(p => ({ label: p, value: p }))"
                label="Plateforme"
                placeholder="Sélectionnez une plateforme"
            />
        </div>
        <div class="form-group">
            <SelectBox
                v-model="jeuxVideoForm.genre"
                :options="Object.values(Genre).map(p => ({ label: p, value: p }))"
                label="Genre"
                placeholder="Sélectionnez un genre"
            />
        </div>
        <div class="form-group">
            <label for="Completude">Complet</label>
            <PushButtonList
                v-model="jeuxVideoForm.complet"
                :buttons="Object.values(Completude)"
                label="Completude"
            />
        </div>
        <div class="form-group">
            <label for="Condition">Condition</label>
            <PushButtonList
                v-model="jeuxVideoForm.condition"
                :buttons="Object.values(Condition)" 
                label="Condition"
            />
        </div>
        <div class="form-group">
            <label for="langue">Langue</label>
            <PushButtonList
                v-model="jeuxVideoForm.langue"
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
import { useJeuVideoStore } from '@/stores/jeuVideoStore.ts'
import { JeuVideo } from '@/model/JeuVideo.ts'


interface JeuxVideoFormData {
  titre: string
  plateforme: string
  langue: string
  complet: Completude
  condition: Condition
  description: string
  genre: Genre
}

const jeuxVideoForm = reactive<JeuxVideoFormData>({
  titre: '',
  plateforme: '',
  langue: '',
  complet: Completude.COMPLET,
  condition: Condition.COMME_NEUF,
  description: '',
  genre: Genre.AUTRE,
})

const submitting = ref(false);
const { saveGame } = useJeuVideoStore()

function validateForm(): boolean {
  // Logique de validation du formulaire
  if(!jeuxVideoForm.titre || !jeuxVideoForm.plateforme || !jeuxVideoForm.langue) {
    return false
  }
  // Retourne true si le formulaire est valide, sinon false
  return true
}


function submitForm() {
  if (validateForm()) {
    // Logique pour soumettre le formulaire
    const jeuxVideo = new JeuVideo(
      Date.now(), // Utilisation de l'horodatage comme identifiant unique
      jeuxVideoForm.titre,
      jeuxVideoForm.plateforme,
      jeuxVideoForm.langue,
      jeuxVideoForm.complet,
      jeuxVideoForm.condition,
      jeuxVideoForm.description,
      jeuxVideoForm.genre
    );
    saveGame(jeuxVideo);
    console.log('Form data:', jeuxVideoForm)
    resetForm();
  } else {
    console.log('Form is invalid')
  }
}

function resetForm() {
  jeuxVideoForm.titre = '';
  jeuxVideoForm.plateforme = '';
  jeuxVideoForm.langue = '';
  jeuxVideoForm.complet = Completude.COMPLET;
  jeuxVideoForm.condition = Condition.COMME_NEUF;
  jeuxVideoForm.description = '';
  jeuxVideoForm.genre = Genre.AUTRE;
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