import { createRouter, createWebHistory } from 'vue-router'

/**
 * Application routes. Every view is lazy-loaded so it ends up in its own chunk.
 * Only a placeholder home route exists until the real pages are added (Phase 4).
 */
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('@/views/HomeView.vue'),
    },
  ],
})

export default router
