<script setup>
import FilmCard from "./FilmCard.vue";
import { ref, computed } from "vue";

const props = defineProps({
  films: {
    type: Array,
    required: true,
  },
});

const search = ref("");

const filteredFilms = computed(() => {
  // Ignore les espaces au début et à la fin
  const query = search.value.trim().toLowerCase();

  // Si la recherche est vide, on affiche tous les films
  if (!query) {
    return props.films;
  }

  // filter() passe sur chaque film et le garde si la fonction renvoie true
  return props.films.filter((film) => {
    const title = film.titre.toLowerCase();

    // Certains films n'ont pas de titre original. Dans ce cas, ?? utilise ''.
    const originalTitle = (film.titreOriginal ?? "").toLowerCase();

    // includes() vérifie si le titre contient le texte recherché.
    // Avec ||, une correspondance dans l'un des deux titres suffit.
    return title.includes(query) || originalTitle.includes(query);
  });
});
</script>

<template>
  <div class="filter">
    <input
      v-model="search"
      type="search"
      aria-label="Rechercher un film"
      placeholder="Rechercher un film…"
    />
  </div>

  <div class="film-list">
    <FilmCard v-for="film in filteredFilms" :key="film.id" :film="film" />
  </div>
</template>
