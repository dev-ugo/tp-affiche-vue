import {defineStore } from 'pinia'

export const useSelectionStore = defineStore('selection', {
    state: () => ({
        selectedFilms : [],
    }),

    actions: {
        addFilm(film) {
            // 2 films avec le même identifiant représentent le même film
            const alreadySelected = this.selectedFilms.some((item) => item.id === film.id)

            if (!alreadySelected) {
                this.selectedFilms.push(film)
            }
        },

        removeFilm(filmId) {
            // On garde tous les films sauf celui qui correspond à l'identifiant
            this.selectedFilms = this.selectedFilms.filter((film) => film.id !== filmId)
        }
    }
})


