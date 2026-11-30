<script setup>

import { ref, computed } from 'vue'

const cinemaName = ref('La Praille')
const firstName = ref('Ugo')

// Le nom complet se recalcule si le nom de la salle ou le prénom change.
const fullCinemaName = computed(() => `Cinéma ${cinemaName.value} ${firstName.value}`)
</script>

<template>

<header class="cinema-header">
    <div class="container cinema-header__inner">
        <h1 class="cinema-header__title">
            {{ fullCinemaName }}
        </h1>
    </div>

</header>


</template>