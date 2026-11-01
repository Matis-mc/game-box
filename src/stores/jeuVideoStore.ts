import { GAME_STORAGE_KEY } from "@/config"
import type { JeuVideo } from "@/model/JeuVideo"
import { defineStore } from "pinia"
import { ref } from "vue"

export const useJeuVideoStore = defineStore('jeuxVideos', () => {
  
  const games = ref<JeuVideo[]>([]);
  loadGames();
  
  function loadGames(){
    const loadedGames = localStorage.getItem(GAME_STORAGE_KEY)
    if (loadedGames) {
      games.value = JSON.parse(loadedGames) as JeuVideo[]
    } else {
      games.value = []
    }
  }

  function saveGame(game: JeuVideo) {
    games.value.push(game);
    localStorage.setItem(GAME_STORAGE_KEY, JSON.stringify(games.value));
  }

  return { saveGame, games};

});