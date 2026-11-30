# alaffiche

Application Vue 3 + Vite (Vue Router, Pinia) affichant le programme du cinéma Arena La Praille.

## Installation

```sh
npm install
```

## Lancer en développement

```sh
npm run dev
```

## Build de production

```sh
npm run build
npm run preview
```

## Structure

```
src/
├── assets/       # cinema.css (styles globaux), images
├── data/         # arena-lapraille.js (données des films)
├── components/   # Composants réutilisables
├── router/       # Configuration des routes
├── stores/       # Stores Pinia
├── views/        # Pages (une par route)
├── App.vue
└── main.js
```
