<script setup>
import { films } from "./data/arena-lapraille.js";
import CinemaHeader from "./components/CinemaHeader.vue";
import FilmCard from './components/FilmCard.vue'
import FilmList from './components/FilmList.vue'
</script>

<template>
  <CinemaHeader />
  <main class="container page">
    <FilmList :films="films" />
  </main>
</template>
