import { GAME_STORAGE_KEY } from "@/config"
import type { JeuVideo } from "@/model/JeuVideo"
import { httpService } from "@/services/http";
import { defineStore } from "pinia"
import { ref } from "vue"

function parseStoredGames(serializedGames: string | null): JeuVideo[] {
  if (!serializedGames) {
    return []
  }

  try {
    const parsedGames: unknown = JSON.parse(serializedGames)
    if (!Array.isArray(parsedGames)) {
      console.warn('Les jeux sauvegardés ne sont pas un tableau. La collection sera vide.')
      return []
    }

    return parsedGames as JeuVideo[]
  } catch (error) {
    console.warn('Impossible de lire les jeux sauvegardés. La collection sera vide.', error)
    return []
  }
}

export const useJeuVideoStore = defineStore('jeuxVideos', () => {
  
  const isSync = ref<Boolean>(false);  
  const games = ref<JeuVideo[]>([]);
  
  games.value = loadGames(); // On charge immédiatement les jeux en local, sans attendre le retour du serveur.
  syncGame(); // On lance en fond un sync avec le serveur
  
  
  function loadGames(): JeuVideo[] {
    return parseStoredGames(localStorage.getItem(GAME_STORAGE_KEY))
  }

  async function syncGame() {
    console.log("Sync Game");
    await httpService.syncVideoGame(games.value).then((response) => {
      isSync.value = true;
      console.log("Is sync = true");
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

  async function deleteGame(game: JeuVideo) {
    game.deleted = true
    game.sync = false
    localStorage.setItem(GAME_STORAGE_KEY, JSON.stringify(games.value))
    await syncGame()
  }

  return { saveGame, deleteGame, syncGame, isSync, games};

});