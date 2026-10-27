import { AUTH_STORAGE_KEY, VITE_API_URL } from '@/config'
import axios from 'axios'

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
        username: username,
        password: password
      })
      return {
        userID: response.data.userID,
        username: response.data.username,
        token: response.data.token
      }
    } catch (error) {
      console.error('Erreur login utilisateur:', error);
      if (error instanceof Error) {
        throw error;
      }
      throw new Error('Erreur inconnue lors du login de l\'utilisateur');
    }
  }

  async syncVideoGame(){
    
  }
}

export const httpService = new HttpService()