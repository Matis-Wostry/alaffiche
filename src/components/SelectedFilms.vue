<script setup>
import { useSelectionStore } from "@/stores/selection.js";

const selection = useSelectionStore();
</script>

<template>
  <div v-if="selection.films.length === 0" class="empty-state">
    <p> Aucun film sélectionné. </p>
    <RouterLink to="/" class="btn btn-outline">Retour aux films</RouterLink>
  </div>
  

  <ul v-else class="selection">
    <li v-for="film in selection.films" :key="film.id" class="selection__item">
      <img :src="film.imageURL" :alt="`Affiche de ${film.titre}`" />
      <RouterLink :to="`/film/${film.id}`" class="selection__item-title">
        {{ film.titre }}
      </RouterLink>
      <button class="btn btn-outline" @click="selection.retirer(film.id)">
        Retirer
      </button>
    </li>
  </ul>
</template>
