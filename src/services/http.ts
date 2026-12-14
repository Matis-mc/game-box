import { AUTH_STORAGE_KEY, VITE_API_URL } from '@/config'
import type { JeuVideo } from '@/model/JeuVideo'
import type { User } from '@/stores/auth'
import axios from 'axios'
import { jwtDecode } from 'jwt-decode'

export class HttpService {

currentUserId(): string | null {
  try {
    const raw = localStorage.getItem(AUTH_STORAGE_KEY)
    const id = raw ? (JSON.parse(raw) as { id?: string | number }).id : undefined
    return id === undefined ? null : String(id)
  } catch {
    return null
  }
}

async loginUser(username: String, password: String) {
    try {
      const response = await axios.post(VITE_API_URL + "/auth/login", {
        email: username,
        password: password
      })
      return jwtDecode<User>(response.data.token);

    } catch (error) {
      console.error('Erreur login utilisateur:', error);
      if (error instanceof Error) {
        throw error;
      }
      throw new Error('Erreur inconnue lors du login de l\'utilisateur');
    }
  }

  async registerUser(prenom: String, nom: String, username: String, password: String) {
    try {
      const response = await axios.post(VITE_API_URL + "/auth/signup", {
        prenom: prenom,
        nom: nom,
        email: username,
        password: password
      })
      return jwtDecode<User>(response.data.token);
    } catch (error) {
      console.error('Erreur lors de l\'inscription de l\'utilisateur:', error);
      if (error instanceof Error) {
        throw error;
      }
      throw new Error('Erreur inconnue lors de l\'inscription de l\'utilisateur');
    }
  }

  async syncVideoGame(games: JeuVideo[]){
      const userId = this.currentUserId();
      let createdGames = this.getCreatedGame(games);
      let updatedGames = this.getUpdatedGame(games);
      try {
        if (createdGames.length > 0) {
          await axios.post(VITE_API_URL + "/games/" + userId, createdGames);
        }
        if (updatedGames.length > 0) {
          await axios.put(VITE_API_URL + "/games/" + userId, updatedGames);
        }
        // Marquer les jeux comme synchronisés après la synchronisation réussie
        [...createdGames, ...updatedGames].forEach(game => game.setSync(true));
      } catch (error) {
        console.error('Erreur lors de la synchronisation des jeux vidéo:', error);
        if (error instanceof Error) {
          throw error;
        }
        throw new Error('Erreur inconnue lors de la synchronisation des jeux vidéo');
      }

      return this.fetchVideoGame();
  }

  async fetchVideoGame() {
    const userId = this.currentUserId();
    try {
      const response = await axios.get(VITE_API_URL + "/games/" + userId);
      return response.data as JeuVideo[];
    } catch (error) {
      console.error('Erreur lors de la récupération des jeux vidéo:', error);
      if (error instanceof Error) {
        throw error;
      }
      throw new Error('Erreur inconnue lors de la récupération des jeux vidéo');
    }
  }

  getCreatedGame(games: JeuVideo[]){
    return games.filter(game => !game.sync && !game.id);
  }

  getUpdatedGame(games: JeuVideo[]){
    return games.filter(game => !game.sync && game.id);
  }

  getUserDataFromToken(token : string){
    return jwtDecode<User>(token)
  }

}

export const httpService = new HttpService()