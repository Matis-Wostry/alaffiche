<script setup>
import { films } from "@/assets/arena-lapraille.js";
import FilmCard from "@/components/FilmCard.vue";
</script>

<template>
  <ul class="film-list">
    <li v-for="film in films" :key="film.id">
      <FilmCard :film="film" />
    </li>
  </ul>
</template>

<style scoped></style>
