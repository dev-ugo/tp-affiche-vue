<script setup>
import { useSelectionStore } from "../stores/selection.js";

const selectionStore = useSelectionStore();
</script>

<template>
  <main class="container page">
    <h2>Ma sélection</h2>

    <p v-if="selectionStore.selectedFilms.length === 0" class="empty-state">
      Ta sélection est vide.
    </p>

    <ul v-else class="selection">
      <li
        v-for="film in selectionStore.selectedFilms"
        :key="film.id"
        class="selection__item"
      >
        <RouterLink :to="`/film/${film.id}`" class="selection__item-title">
          {{ film.titre }}
        </RouterLink>
      </li>
    </ul>
  </main>
</template>
