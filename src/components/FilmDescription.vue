<script setup>
import { formatDuree } from "@/utils/duree.js";

defineProps({
  film: {
    type: Object,
    required: true,
  },
});
</script>

<template>
  <div class="film-detail">
    <img
      class="film-detail__poster"
      :src="film.imageURL"
      :alt="`Affiche de ${film.titre}`"
    />

    <div class="film-detail__content">
      <h2>{{ film.titre }}</h2>
      <p v-if="film.titreOriginal" class="film-card__original">
        {{ film.titreOriginal }}
      </p>

      <ul class="tags">
        <li class="tag tag--age">{{ film.ageLegal }}+</li>
        <li v-for="genre in film.genre" :key="genre" class="tag">
          {{ genre }}
        </li>
      </ul>

      <p>{{ formatDuree(film.duree) }}<p>
      </p> {{ film.langue }}</p>

      <p class="film-detail__description">{{ film.description }}</p>

      <h3>Séances</h3>
      <ul class="seances">
        <li v-for="seance in film.seances" :key="seance.salle + seance.heure" class="seance">
          <p class="seance__heure">{{ seance.heure }}</p>
          <p class="seance__salle">Salle {{ seance.salle }}</p>
        </li>
      </ul>

      <RouterLink to="/" >
        <btn class="btn btn-outline"> Retour aux films </btn>
      </RouterLink>
    </div>
  </div>
</template>
