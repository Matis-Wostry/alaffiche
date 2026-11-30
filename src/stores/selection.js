import { ref } from "vue";
import { defineStore } from "pinia";

export const useSelectionStore = defineStore("selection", () => {
  const films = ref([]);

  function estSelectionne(id) {
    return films.value.some((f) => f.id === id);
  }

  function ajouter(film) {
    if (!estSelectionne(film.id)) {
      films.value.push(film);
    }
  }
  
  function retirer(id) {
    films.value = films.value.filter((f) => f.id !== id);
  }

  return { films, estSelectionne, ajouter, retirer };
});
