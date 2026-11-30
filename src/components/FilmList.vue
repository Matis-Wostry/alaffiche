<script setup>
import { ref, computed } from "vue";
import { films } from "@/assets/arena-lapraille.js";
import FilmCard from "@/components/FilmCard.vue";

const recherche = ref("");

const filmsFiltres = computed(() => {
  const texte = recherche.value.toLowerCase();
  return films.filter(
    (film) =>
    //On cherche dans les titres de films OU (||) dans les titres originqux
      film.titre.toLowerCase().includes(texte) ||
      (film.titreOriginal || "").toLowerCase().includes(texte),
  );
});
</script>

<template>
  <div class="filter">
    <input
      v-model="recherche"
      type="text"
      placeholder="Rechercher un film..."
    />
  </div>

  <ul class="film-list">
    <li v-for="film in filmsFiltres" :key="film.id">
      <RouterLink :to="`/film/${film.id}`">
        <FilmCard :film="film" />
      </RouterLink>
    </li>
  </ul>
</template>

<style scoped></style>
