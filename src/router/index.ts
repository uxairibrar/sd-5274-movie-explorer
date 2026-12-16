import { createRouter, createWebHistory } from 'vue-router'

/**
 * Application routes. Every view is lazy-loaded so it ends up in its own chunk (REQ-020).
 * `/movie/:id` has no guard: any ID reaches the details view, which handles unknown IDs
 * itself (Phase 7), so there is a single not-found path for movies.
 */
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('@/views/HomeView.vue'),
    },
    {
      path: '/movie/:id',
      name: 'movie-details',
      component: () => import('@/views/MovieDetailsView.vue'),
      props: true,
    },
    {
      path: '/favorites',
      name: 'favorites',
      component: () => import('@/views/FavoritesView.vue'),
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: () => import('@/views/NotFoundView.vue'),
    },
  ],
})

export default router
