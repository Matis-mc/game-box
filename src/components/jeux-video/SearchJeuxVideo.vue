<template>
    <div class="search-area">
        <SearchBar v-model="searchQuery" placeholder="Rechercher un jeu vidéo..." />
        <div class="resulat-list">
            <div class="result-item" v-for="jeu in filteredJeux" :key="jeu.id ?? `${jeu.titre}-${jeu.plateforme}-${jeu.dateAjout}`">
                <JeuxVideoListItem
                    :jeuVideo="jeu"
                    @select="emit('select-game', $event)"
                    @delete="handleDelete"
                />
            </div>
        </div>
    </div>
    
</template>
<script setup lang="ts">
import { useJeuVideoStore } from '@/stores/jeuVideoStore';
import { computed, watch } from 'vue';
import SearchBar from '@/components/ui/SearchBar.vue';
import JeuxVideoListItem from './JeuxVideoListItem.vue';
import type { JeuVideo } from '@/model/JeuVideo'


const jeuVideoStore = useJeuVideoStore();
const emit = defineEmits<{
    'select-game': [game: JeuVideo]
    'suggestions-change': [hasSuggestions: boolean]
}>()

const searchQuery = defineModel<string>({ default: '' })

async function handleDelete(game: JeuVideo) {
    await jeuVideoStore.deleteGame(game)
}

const filteredJeux = computed(() => {
    if (!searchQuery.value || searchQuery.value.length < 3) {
        return [];
    }
    return jeuVideoStore.games.filter(jeu => 
        !jeu.deleted && jeu.titre.toLowerCase().includes(searchQuery.value.toLowerCase())
    )
})

watch(filteredJeux, (games) => {
    emit('suggestions-change', games.length > 0)
}, { immediate: true })


</script>