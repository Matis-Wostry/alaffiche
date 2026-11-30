<script setup>
import { ref, computed } from 'vue'

const nomSalle = ref('La Praille')
const prenom = ref('Matis')

const nomComplet = computed(() => `${nomSalle.value} ${prenom.value}`)
</script>

<template>
  <header class="cinema-header">
    <div class="container cinema-header__inner">
      <h1 class="cinema-header__title">Cinéma <span>{{ nomComplet }}</span></h1>
    </div>
  </header>
</template>
