import { createRouter, createWebHistory } from 'vue-router'

/** Locale keys of the page titles shown in the title bar under the header. */
export type PageTitleKey = 'home.title' | 'details.title' | 'favorites.title' | 'notFound.title'

declare module 'vue-router' {
  interface RouteMeta {
    /** Title shown in the title bar (`PageTitleBar`). */
    titleKey?: PageTitleKey
  }
}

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
      meta: { titleKey: 'home.title' },
    },
    {
      path: '/movie/:id',
      name: 'movie-details',
      component: () => import('@/views/MovieDetailsView.vue'),
      props: true,
      meta: { titleKey: 'details.title' },
    },
    {
      path: '/favorites',
      name: 'favorites',
      component: () => import('@/views/FavoritesView.vue'),
      meta: { titleKey: 'favorites.title' },
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: () => import('@/views/NotFoundView.vue'),
      meta: { titleKey: 'notFound.title' },
    },
  ],
})

export default router
