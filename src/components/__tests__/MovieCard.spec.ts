import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'

import router from '@/router'
import { useFavoritesStore } from '@/stores/favorites'
import type { MovieSummary } from '@/types/movie'
import MovieCard from '../MovieCard.vue'

const movie: MovieSummary = {
  id: 'inception-2010',
  title: 'Inception',
  releaseDate: '2010-07-16',
  posterUrl:
    'https://upload.wikimedia.org/wikipedia/en/2/2e/Inception_%282010%29_theatrical_poster.jpg',
}

function mountCard() {
  return mount(MovieCard, { props: { movie }, global: { plugins: [router] } })
}

describe('MovieCard', () => {
  it('shows the title and the release date', () => {
    const wrapper = mountCard()

    expect(wrapper.find('h2').text()).toBe('Inception')
    const date = wrapper.find('time')
    expect(date.attributes('datetime')).toBe('2010-07-16')
    expect(date.text()).toBe('Jul 16, 2010')
  })

  it('shows the poster with meaningful alt text', () => {
    const img = mountCard().find('img')

    expect(img.attributes('src')).toBe(movie.posterUrl)
    expect(img.attributes('loading')).toBe('lazy')
    expect(img.attributes('alt')).toBe('Poster of Inception')
  })

  it('shows a labelled placeholder when the poster fails to load', async () => {
    const wrapper = mountCard()

    await wrapper.find('img').trigger('error')

    expect(wrapper.find('img').exists()).toBe(false)
    const placeholder = wrapper.find('[role="img"]')
    expect(placeholder.attributes('aria-label')).toBe('Poster of Inception')
  })

  it('links the title to the movie details page', () => {
    const link = mountCard().find('h2 a')

    expect(link.attributes('href')).toBe('/movie/inception-2010')
    expect(link.text()).toBe('Inception')
  })

  it('has a favorite button outside the link, so it never opens the details', async () => {
    const wrapper = mountCard()
    const button = wrapper.find('button[aria-pressed]')

    expect(button.exists()).toBe(true)
    expect(button.element.closest('a')).toBeNull()

    await button.trigger('click')
    expect(useFavoritesStore().isFavorite('inception-2010')).toBe(true)
  })
})
