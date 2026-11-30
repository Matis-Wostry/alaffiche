<script setup>
import { ref, computed } from 'vue'
import { RouterLink } from 'vue-router'

const nomSalle = ref('La Praille')
const prenom = ref('Matis')

const nomComplet = computed(() => `${nomSalle.value} ${prenom.value}`)
</script>

<template>
  <header class="cinema-header">
    <div class="container cinema-header__inner">
      <h1 class="cinema-header__title">Cinéma <span>{{ nomComplet }}</span></h1>
      <nav class="nav">
        <RouterLink to="/">Accueil</RouterLink>
        <RouterLink to="/acces">Accès au cinéma</RouterLink>
        <RouterLink to="/selection">Ma sélection</RouterLink>
      </nav>
    </div>
  </header>
</template>
