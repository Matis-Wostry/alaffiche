<script setup>
import { computed } from "vue";
import { useRoute } from "vue-router";
import { films } from "@/assets/arena-lapraille.js";
import FilmDescription from "@/components/FilmDescription.vue";

const route = useRoute();

const film = computed(() => films.find((f) => f.id === Number(route.params.id)));
</script>

<template>
  <main class="container page">
    <FilmDescription v-if="film" :film="film" />
    <div v-else class="empty-state">
      <p>Film introuvable.</p>
      <RouterLink to="/" class="btn btn-outline">Retour aux films</RouterLink>
    </div>
  </main>
</template>
