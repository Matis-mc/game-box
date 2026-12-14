import { GAME_STORAGE_KEY } from "@/config"
import type { JeuVideo } from "@/model/JeuVideo"
import { httpService } from "@/services/http";
import { defineStore } from "pinia"
import { ref } from "vue"

export const useJeuVideoStore = defineStore('jeuxVideos', () => {
  
  const isSync = ref<Boolean>(false);  
  const games = ref<JeuVideo[]>([]);
  
  loadGames(); // On charge immédiatement les jeux en local, sans attendre le retour du serveur.
  syncGame(); // On lance en fond un sync avec le serveur
  
  
  function loadGames(){
    const loadedGames = localStorage.getItem(GAME_STORAGE_KEY)
    if (loadedGames) {
      games.value = JSON.parse(loadedGames) as JeuVideo[]
    } else {
      games.value = []
    }
  }

  async function syncGame() {
    console.log("Sync Game");
    isSync.value = true;
    await httpService.syncVideoGame(games.value).then((response) => {
      if(response != null){
        const gamesData = response as JeuVideo[]
        games.value = gamesData
        localStorage.setItem(GAME_STORAGE_KEY, JSON.stringify(games.value));
      }
    })
    .finally(() => isSync.value = false)
  }

  function saveGame(game: JeuVideo) {
    games.value.push(game);
    localStorage.setItem(GAME_STORAGE_KEY, JSON.stringify(games.value));
  }

  return { saveGame, syncGame, isSync, games};

});