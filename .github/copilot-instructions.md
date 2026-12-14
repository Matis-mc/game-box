# Instructions Copilot

## Présentation du projet

**Nom :** Game Box
**Description :** GameBox est une application web qui permet aux utilisateurs de gérer leur collection de jeux vidéo. Les utilisateurs peuvent ajouter, modifier et supprimer des jeux vidéo, ainsi que consulter les détails de chaque jeu.
**Fonctionnalités clés :** Ajout, modification et suppression de jeux vidéo, consultation des détails des jeux.
- 
- 

## Stack technique

- Vue 3 (Composition API, `<script setup>`)
- TypeScript 
- Vite
- Pinia (state management)
- Vue Router
- Vitest + Vue Test Utils
- ESLint + Prettier

## Arborescence du projet

```
<!-- Collez ici l'arborescence (ex. via `tree -L 3 -I node_modules`) -->
src/
├── components/ les composants réutilisables
├── services/ la logique métier et les appels API
├── router/ la getsion de la navigation au sein de l'application
├── stores/ la gestion d'état globale avec Pinia
├── views/ les vues de l'application (pages)
├── styles/ les styles globaux et variables CSS
├── App.vue
└── main.ts
```

### Rôle des dossiers

<!-- Précisez ce que contient chaque dossier important. -->
- `src/components/` : Des composants réutilisables, de préférence petits et ciblés.
- `src/stores/` : Les stores Pinia pour la gestion d'état, par domaine, actuellement, authentification et jeuxVideo
- `src/views/` : L'application est découpée en vues, qui sont des composants de plus haut niveau représentant une page ou un écran.
- `src/services/` : La logique métier et les appels API sont centralisés dans des services, pour éviter de polluer les composants.

## Conventions de code

### Vue
- Toujours utiliser `<script setup lang="ts">` et la Composition API (pas d'Options API).
- Ordre dans un SFC : `<script setup>`, puis `<template>`, puis `<style scoped>`.
- Typer les props avec `defineProps<{ ... }>()` et les événements avec `defineEmits<{ ... }>()`.
- Utiliser `ref` / `computed` / `watch` ; préférer `computed` à `watch` quand c'est possible.
- Éviter la logique métier dans les composants : l'extraire dans des composables (`useXxx`) ou des stores.
- Ne jamais muter directement une prop.
- Toujours mettre une `:key` unique et stable dans les `v-for` (jamais l'index si la liste est mutable).

### Nommage
- Composants : `PascalCase` (`UserCard.vue`), noms en plusieurs mots.
- Composables : `useCamelCase` (`useAuth.ts`).
- Stores Pinia : `useXxxStore`.
- Fichiers utilitaires : `camelCase.ts`.
- Constantes : `UPPER_SNAKE_CASE`.

### TypeScript
- Éviter `any` ; préférer `unknown` ou un type précis.
- Définir les types partagés dans `src/types/`.
- Utiliser `interface` pour les objets, `type` pour les unions.

### Style
- `<style scoped>` par défaut.
- css classique, les variables sont définies dans `src/assets/styles/base.css, token.css et palette.css`.
- utilise toujours les couleurs et tailles définies dans les variables CSS, jamais de valeurs en dur.

## Gestion d'état et API

- État global dans Pinia uniquement (stores en syntaxe « setup »).
- Appels API centralisés dans `src/services/` (jamais directement dans les composants).
- Gérer systématiquement les états `loading`, `error` et `empty`.

## Tests

- Tests unitaires avec Vitest et Vue Test Utils, placés à côté du fichier (`Xxx.spec.ts`).
- Tester le comportement visible par l'utilisateur plutôt que les détails d'implémentation.
- Tout nouveau composable ou store doit être accompagné de tests.

## Commandes utiles

```bash
npm run dev        # serveur de développement
npm run build      # build de production
npm run test       # tests unitaires
npm run lint       # lint
npm run type-check # vérification TypeScript
```

## Règles pour Copilot

- Répondre en français, commenter le code en <!-- français / anglais -->.
- Respecter l'arborescence et les conventions ci-dessus.
- Ne pas ajouter de dépendance sans me le demander.
- Proposer des changements minimaux et ciblés ; ne pas refactorer ce qui n'est pas demandé.
- Pour toute nouvelle fonctionnalité, indiquer où placer les fichiers (composant, store, service, test).
- Signaler les problèmes d'accessibilité (a11y) et de performance rencontrés.

## Points d'attention spécifiques

<!-- Pièges connus, décisions d'architecture, parties legacy, variables d'environnement, etc. -->


<!-- rtk-instructions v2 -->
# RTK — Token-Optimized CLI

**rtk** is a CLI proxy that filters and compresses command outputs, cutting 60-90% of bash output.

## Rule

Prefix external programs with `rtk`:

```bash
# Instead of:              Use:
git status                 rtk git status
git log -10                rtk git log -10
cargo test                 rtk cargo test
docker ps                  rtk docker ps
kubectl get pods           rtk kubectl get pods
```

Do not prefix shell builtins or keywords — `test`, `[`, `read`, `cd`, `echo`,
`export`, `eval`, `source`, `printf`. Commands such as `test`, `read`, and
`env` also have RTK subcommands with different meanings; invoke the native
command directly when you need it.

## Meta commands (use directly)

```bash
rtk gain              # Token savings dashboard
rtk gain --history    # Per-command savings history
rtk discover          # Find missed rtk opportunities
rtk bypass <cmd>      # Run raw (no filtering) but track usage
```
<!-- /rtk-instructions -->
