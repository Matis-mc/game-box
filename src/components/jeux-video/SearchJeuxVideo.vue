<template>
    <div class="search-area">
        <SearchBar v-model="searchQuery" placeholder="Rechercher un jeu vidéo..." />
        <div class="resulat-list">
            <div class="result-item" v-for="jeu in filteredJeux" :key="jeu.id">
                <JeuxVideoListItem :jeuVideo="jeu" />
            </div>
        </div>
    </div>
    
</template>
<script setup lang="ts">
import { useJeuVideoStore } from '@/stores/jeuVideoStore';
import { computed } from 'vue';
import SearchBar from '@/components/ui/SearchBar.vue';
import JeuxVideoListItem from './JeuxVideoListItem.vue';


const jeuVideoStore = useJeuVideoStore();
const jeux = jeuVideoStore.games;

const searchQuery = defineModel<string>({ default: '' })

const filteredJeux = computed(() => {
    if (!searchQuery.value || searchQuery.value.length < 3) {
        return [];
    }
    return jeux.filter(jeu => 
        jeu.titre.toLowerCase().includes(searchQuery.value.toLowerCase())
    )
})


</script>