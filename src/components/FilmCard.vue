<script setup>
// Le composant parent transmet le film à afficher via la prop film.
defineProps({
  film: {
    type: Object,
    required: true,
  },
});
</script>

<template>
  <RouterLink :to="`/film/${film.id}`">
    <article class="film-card">
      <img
        class="film-card__poster"
        :src="film.imageURL"
        :alt="`Affiche de ${film.titre}`"
      />

      <div class="film-card__body">
        <h2 class="film-card__title">{{ film.titre }}</h2>

        <p v-if="film.titreOriginal" class="film-card__original">
          {{ film.titreOriginal }}
        </p>

        <p class="film-card__meta">{{ film.duree }} min</p>

        <ul class="tags">
          <li v-for="genre in film.genre" :key="genre" class="tag">
            {{ genre }}
          </li>
        </ul>
      </div>
    </article>
  </RouterLink>
</template>
