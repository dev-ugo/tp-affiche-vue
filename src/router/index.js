import { createRouter, createWebHistory } from "vue-router";
import HomeView from "@/views/HomeView.vue";
import AccessView from "@/views/AccessView.vue";
import FilmDescription from "@/components/FilmDescription.vue";

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: "/", component: HomeView },
    { path: "/acces", component: AccessView },
    { path: "/film/:id", component: FilmDescription },
  ],
});

export default router;