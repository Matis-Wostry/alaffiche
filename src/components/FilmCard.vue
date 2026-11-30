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
  <div class="film-card">
    <img
      class="film-card__poster"
      :src="film.imageURL"
      :alt="`Affiche de ${film.titre}`"
    />

    <div class="film-card__body">
      <h3 class="film-card__title">{{ film.titre }}</h3>
      <p v-if="film.titreOriginal" class="film-card__original">
        {{ film.titreOriginal }}
      </p>
      <p class="film-card__meta">{{ formatDuree(film.duree) }}</p>

      <ul class="tags">
        <li v-for="genre in film.genre" :key="genre" class="tag">
          {{ genre }}
        </li>
      </ul>
    </div>
  </div>
</template>
