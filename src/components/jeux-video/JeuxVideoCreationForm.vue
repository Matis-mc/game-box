<template>
    <form class = "jv-form" @submit.prevent="submitForm">
        <div class="form-group">
            <label for="titre">Titre</label>
            <input type="text" id="titre" v-model="jeuxVideoForm.titre" required />
        </div>
        <div class="form-group">
            <SelectBox
                v-model="jeuxVideoForm.plateforme"
                :options="Object.values(Console)
                    .filter((platform): platform is Console => typeof platform === 'string')
                    .map(platform => ({ label: platform, value: platform }))"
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
            <label>Contenu de la boite</label>
            <PushButtonList
                v-model="jeuxVideoForm.complet"
                :buttons="Object.values(Completude)"
                label="Completude"
            />
        </div>
        <div class="form-group">
            <label>Etat</label>
            <PushButtonList
                v-model="jeuxVideoForm.condition"
                :buttons="Object.values(Condition)" 
                label="Condition"
            />
        </div>
        <div class="form-group">
            <label>Langue</label>
            <PushButtonList
                v-model="jeuxVideoForm.langue"
                :buttons="['Francais', 'Internationnale']" 
                label="Langue"
            />
        </div>
        
        <button class="submit-button" type="submit" :disabled="submitting">
            {{ submitting ? 'Envoi…' : 'Ajouter à la pile' }}
        </button> 
        
        
        </form>
    
</template>

<script setup lang="ts">
import { Genre } from '@/model/enum/Genre.ts'
import { Completude } from '@/model/enum/Completude'
import { Condition } from '@/model/enum/Condition'
import { Langue } from '@/model/enum/Langue'
import { reactive, ref } from 'vue'
import SelectBox from '../ui/SelectBox.vue'
import { Console } from '@/model/enum/Console'
import PushButtonList from '../ui/PushButtonList.vue'
import { useJeuVideoStore } from '@/stores/jeuVideoStore.ts'
import { JeuVideo } from '@/model/JeuVideo.ts'


interface JeuxVideoFormData {
  titre: string
  plateforme: string
  langue: Langue
  complet: Completude
  condition: Condition
  description: string
  genre: Genre
}

const jeuxVideoForm = reactive<JeuxVideoFormData>({
  titre: '',
  plateforme: '',
  langue: Langue.FRANCAIS,
  complet: Completude.COMPLET,
  condition: Condition.COMME_NEUF,
  description: '',
  genre: Genre.AUTRE,
})

const submitting = ref(false);
const { saveGame } = useJeuVideoStore()
const emit = defineEmits<{
  created: []
}>()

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
      null,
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
    emit('created');
  } else {
    console.log('Form is invalid')
  }
}

function resetForm() {
  jeuxVideoForm.titre = '';
  jeuxVideoForm.plateforme = '';
  jeuxVideoForm.langue = Langue.FRANCAIS;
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
  gap: 2px;
  padding-inline: 16px;
  border-radius: 8px;
  background-color: var(--surface-niveau-1);
  box-shadow: var(--box-shadow);
  align-items: center;
  color: var(--color-on-primary);
  font-family: var(--videogame-label-font);
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 4px;
  width: 100%;
  padding-top: 2px;
}


.submit-button {
  padding: 10px 16px;
  border: var(--border);
  border-radius: 4px;
  background-color: var(--item-niveau-1);
  cursor: pointer;
  width: 100%;
  font-family: var(--videogame-label-font);
  font-size: var(--font-size-lg);
  color: var(--color-on-secundary);
  justify-content: center;
  box-shadow: var(--box-shadow-item);
  font-weight: 600;

}

input[type="text"] {
  padding: 8px;
  border: var(--border);
  border-radius: 4px;
  background-color: var(--surface-niveau-2);
  color: var(--color-text);
  font-family: var(--videogame-label-font);
  font-size: var(--font-pixel-size);
}

</style>