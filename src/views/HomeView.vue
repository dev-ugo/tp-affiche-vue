<script setup>
import FilmList from '@/components/FilmList.vue'
import { films } from '@/data/arena-lapraille.js'
</script>

<template>
  <main class="container page">
    <FilmList :films="films" />
  </main>
</template>