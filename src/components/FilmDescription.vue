<script setup>

import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { films } from '@/data/arena-lapraille.js'

const route = useRoute()

// L'URL fournit l'identifiant sous forme de texte, par exemple '5'.
const film = computed(() => {
    return films.find((item) => String(item.id) === route.params.id)
})
</script>

<template>
  <main class="container page">
    <article v-if="film" class="film-detail">
      <img
        class="film-detail__poster"
        :src="film.imageURL"
        :alt="`Affiche de ${film.titre}`"
      />

      <div class="film-detail__content">
        <h2>{{ film.titre }}</h2>
        <p v-if="film.titreOriginal">{{ film.titreOriginal }}</p>

        <p>{{ film.duree }} min · {{ film.langue }}</p>

        <ul class="tags">
          <li class="tag tag--age">Âge légal : {{ film.ageLegal }} ans</li>
          <li v-for="genre in film.genre" :key="genre" class="tag">
            {{ genre }}
          </li>
        </ul>

        <p class="film-detail__description">{{ film.description }}</p>

        <h3>Séances</h3>
        <ul class="seances">
          <li
            v-for="seance in film.seances"
            :key="`${seance.salle}-${seance.heure}`"
            class="seance"
          >
            <span class="seance__heure">{{ seance.heure }}</span>
            <span class="seance__salle">Salle {{ seance.salle }}</span>
          </li>
        </ul>
      </div>
    </article>

    <p v-else class="empty-state">Film introuvable.</p>
  </main>
</template>