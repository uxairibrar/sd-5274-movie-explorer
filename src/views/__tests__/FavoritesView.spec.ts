import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'

import router from '@/router'
import { useFavoritesStore } from '@/stores/favorites'
import type { MovieSummary } from '@/types/movie'
import FavoritesView from '../FavoritesView.vue'

const inception: MovieSummary = {
  id: 'inception-2010',
  title: 'Inception',
  releaseDate: '2010-07-16',
  posterUrl: '/posters/inception-2010.svg',
}
const alien: MovieSummary = {
  id: 'alien-1979',
  title: 'Alien',
  releaseDate: '1979-05-25',
  posterUrl: '/posters/alien-1979.svg',
}

function mountView() {
  return mount(FavoritesView, { global: { plugins: [router] } })
}

describe('FavoritesView', () => {
  it('shows an empty state with a link to the search when there are no favorites', () => {
    const wrapper = mountView()

    expect(wrapper.find('h1').exists()).toBe(false) // the title bar shows the page title
    expect(wrapper.find('.favorites__intro').text()).toBe(
      'The movies you saved, kept in this browser. Select one to see its details.',
    )
    expect(wrapper.text()).toContain('No favorites yet')
    const searchLink = wrapper.findAll('a').find((a) => a.text().includes('Search movies'))
    expect(searchLink?.attributes('href')).toBe('/')
  })

  it('lists the favorites with title, poster and release date', () => {
    const store = useFavoritesStore()
    store.addFavorite(inception)
    store.addFavorite(alien)

    const wrapper = mountView()

    expect(wrapper.findAll('li h2').map((h) => h.text())).toEqual(['Inception', 'Alien'])
    expect(wrapper.find('img[alt="Poster of Alien"]').exists()).toBe(true)
    expect(wrapper.find('[role="status"]').text()).toBe('2 favorite movies')
    expect(wrapper.text()).not.toContain('No favorites yet')
  })

  it('removes a favorite with its star button and shows the empty state after the last one', async () => {
    useFavoritesStore().addFavorite(inception)
    const wrapper = mountView()

    await wrapper.find('button[aria-label="Favorite: Inception"]').trigger('click')

    expect(wrapper.find('li').exists()).toBe(false)
    expect(wrapper.text()).toContain('No favorites yet')
  })
})
