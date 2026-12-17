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
  posterUrl: '/posters/inception-2010.svg',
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

    expect(img.attributes('src')).toBe('/posters/inception-2010.svg')
    expect(img.attributes('alt')).toBe('Poster of Inception')
  })

  it('falls back to the placeholder poster when the image fails to load', async () => {
    const wrapper = mountCard()

    await wrapper.find('img').trigger('error')

    expect(wrapper.find('img').attributes('src')).toBe('/posters/fallback.svg')
    expect(wrapper.find('img').attributes('alt')).toBe('Poster of Inception')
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
