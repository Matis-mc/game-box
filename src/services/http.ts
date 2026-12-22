import { AUTH_STORAGE_KEY, VITE_API_URL } from '@/config'
import { JeuVideo } from '@/model/JeuVideo'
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
      const deletedGames = this.getDeletedGame(games);
      const createdGames = this.getCreatedGame(games);
      const updatedGames = this.getUpdatedGame(games);
      try {
        if (deletedGames.length > 0) {
          await this.deleteGame(deletedGames);
        }
        if (createdGames.length > 0) {
          await axios.post(VITE_API_URL + "/api/games/" + userId, createdGames);
        }
        if (updatedGames.length > 0) {
          await axios.put(VITE_API_URL + "/api/games/" + userId, updatedGames);
        }
        // Marquer les jeux comme synchronisés après la synchronisation réussie
        [...createdGames, ...updatedGames].forEach(game => game.sync = true);
      } catch (error) {
        console.error('Erreur lors de la synchronisation des jeux vidéo:', error);
        if (error instanceof Error) {
          throw error;
        }
        throw new Error('Erreur inconnue lors de la synchronisation des jeux vidéo');
      }

      return this.fetchVideoGame();
  }

  async deleteGame(games: JeuVideo[]) {
    const userId = this.currentUserId();
    try {
      games.forEach(async game => 
        { 
          if(game.id) {
            await axios.delete(VITE_API_URL + "/api/games/" + game.id + "/" + userId);
          }
          game.sync = true
        });
    } catch (error) {
      console.error('Erreur lors de la suppression des jeux vidéo:', error);
      if (error instanceof Error) {
        throw error;
      }
      throw new Error('Erreur inconnue lors de la suppression des jeux vidéo');
    }
  }

  async fetchVideoGame(): Promise<JeuVideo[]> {
    const userId = this.currentUserId();
    try {
      const response = await axios.get<JeuVideo[]>(VITE_API_URL + "/api/games/user/" + userId);
      if (!Array.isArray(response.data)) {
        throw new TypeError('La réponse de l’API doit être un tableau de jeux vidéo')
      }

      return response.data.map((game) => new JeuVideo(
        game._id ?? game.id,
        game.titre,
        game.plateforme,
        game.langue,
        game.complet,
        game.condition,
        game.description,
        game.genre,
        new Date(game.dateAjout),
        true
      ));
    } catch (error) {
      console.error('Erreur lors de la récupération des jeux vidéo:', error);
      if (error instanceof Error) {
        throw error;
      }
      throw new Error('Erreur inconnue lors de la récupération des jeux vidéo');
    }
  }

  getCreatedGame(games: JeuVideo[]){
    return games.filter(game => !game.deleted && !game.sync && !game.id);
  }

  getUpdatedGame(games: JeuVideo[]){
    return games.filter(game => !game.deleted && !game.sync && game.id);
  }

  getDeletedGame(games: JeuVideo[]){
    return games.filter(game => game.deleted && !game.sync);
  }

  getUserDataFromToken(token : string){
    return jwtDecode<User>(token)
  }

}

export const httpService = new HttpService()