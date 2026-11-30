<script setup>
import { formatDuree } from "@/utils/duree.js";
import { useSelectionStore } from "@/stores/selection.js";

const selection = useSelectionStore();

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

      <p>{{ formatDuree(film.duree) }}</p>
      <p>{{ film.langue }}</p>

      <p class="film-detail__description">{{ film.description }}</p>

      <h3>Séances</h3>
      <ul class="seances">
        <li
          v-for="seance in film.seances"
          :key="seance.salle + seance.heure"
          class="seance"
        >
          <p class="seance__heure">{{ seance.heure }}</p>
          <p class="seance__salle">Salle {{ seance.salle }}</p>
        </li>
      </ul>

      <div class="actions">
        <RouterLink to="/">
          <btn class="btn btn-outline"> Retour aux films </btn>
        </RouterLink>

        <button
          v-if="selection.estSelectionne(film.id)"
          class="btn btn-outline"
          @click="selection.retirer(film.id)"
        >
          Retirer de ma sélection
        </button>
        <button v-else class="btn btn-primary" @click="selection.ajouter(film)">
          Ajouter à ma sélection
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.actions {
  display: flex;
  gap: 0.75rem;
  flex-wrap: wrap;
}
</style>
