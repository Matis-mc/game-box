# Vue Base

Base de projet : Vue 3, Vite, TypeScript, Vue Router, Pinia, PWA (vite-plugin-pwa), ESLint et Prettier.

## ⚠️ L'authentification n'est PAS sécurisée

Le login ne protège rien. Il sert uniquement à **identifier** un utilisateur :

- Le backend renvoie `{ id, username }`, le front le stocke dans le `localStorage` (clé `auth.user`).
- Les routes privées sont accessibles dès qu'un identifiant est présent dans le `localStorage`, et n'importe qui peut en écrire un à la main depuis la console du navigateur.
- Chaque requête envoie l'en-tête `X-User-Id`, que n'importe quel client peut forger.
- Il n'y a ni token, ni session, ni vérification côté client.

**Toute donnée sensible doit donc être contrôlée côté serveur.** Ne mettez pas cette base en production telle quelle pour des données privées : remplacez d'abord l'authentification (cookie de session `HttpOnly`, JWT, OAuth…).

## Démarrage

```bash
npm install
cp .env.example .env   # puis adapter VITE_API_URL
npm run dev
```

| Commande          | Rôle                                 |
| ----------------- | ------------------------------------ |
| `npm run dev`     | Serveur de développement             |
| `npm run build`   | Vérification des types + build       |
| `npm run preview` | Sert le build (pour tester la PWA)   |
| `npm run lint`    | ESLint (avec correction automatique) |
| `npm run format`  | Prettier sur `src/`                  |

## Structure

```
src/
  config.ts              # API_URL, clé localStorage
  router/index.ts        # routes + guard (login public, le reste privé)
  stores/auth.ts         # store Pinia persisté en localStorage
  stores/notifications.ts# message d'erreur affiché dans App.vue
  services/http.ts       # client fetch + gestion d'erreurs centralisée
  views/                 # LoginView, HomeView
  components/ReloadPrompt.vue  # invite de mise à jour PWA
```

## Backend attendu

`POST {VITE_API_URL}/auth/login` avec `{ "username": "...", "password": "..." }` et réponse `{ "id": 1, "username": "..." }`. Adaptez `stores/auth.ts` si votre contrat diffère. Le backend doit autoriser le CORS (y compris l'en-tête `X-User-Id`).

## Service HTTP

```ts
import { http } from '@/services/http'

const items = await http.get<Item[]>('/items', { query: { page: 1 } })
await http.post('/items', { name: 'test' })
await http.get('/x', { silent: true }) // pas de notification d'erreur
```

- Les erreurs (réseau, 4xx, 5xx) lèvent une `HttpError` (`status`, `message`, `data`) et déclenchent la notification centralisée, sauf avec `silent: true`.
- Une réponse `401` déconnecte l'utilisateur et le renvoie vers `/login` (voir `main.ts`).

## PWA

- Manifest et icônes : `vite.config.ts` et `public/`. Remplacez `pwa-192x192.png` et `pwa-512x512.png` par vos icônes.
- Le service worker pré-cache l'application, qui se relance donc hors ligne. Les appels API ne sont pas mis en cache.
- `registerType: 'prompt'` : une bannière propose de mettre à jour quand une nouvelle version est disponible.
- Le service worker n'est actif que sur le build : testez avec `npm run build && npm run preview` (HTTPS requis hors `localhost`).
