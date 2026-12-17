import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'

import { useFavoritesStore } from '@/stores/favorites'
import type { MovieSummary } from '@/types/movie'
import FavoriteButton from '../FavoriteButton.vue'

const movie: MovieSummary = {
  id: 'inception-2010',
  title: 'Inception',
  releaseDate: '2010-07-16',
  posterUrl: '/posters/inception-2010.svg',
}

describe('FavoriteButton', () => {
  it('is labelled with the movie title', () => {
    const button = mount(FavoriteButton, { props: { movie } }).find('button')

    expect(button.attributes('aria-label')).toBe('Favorite: Inception')
  })

  it('is not pressed when the movie is not a favorite', () => {
    const button = mount(FavoriteButton, { props: { movie } }).find('button')

    expect(button.attributes('aria-pressed')).toBe('false')
  })

  it('is pressed when the movie is already a favorite', () => {
    useFavoritesStore().addFavorite(movie)

    const button = mount(FavoriteButton, { props: { movie } }).find('button')

    expect(button.attributes('aria-pressed')).toBe('true')
  })

  it('adds and removes the movie on click and updates aria-pressed', async () => {
    const store = useFavoritesStore()
    const wrapper = mount(FavoriteButton, { props: { movie } })
    const button = wrapper.find('button')

    await button.trigger('click')
    expect(store.isFavorite('inception-2010')).toBe(true)
    expect(button.attributes('aria-pressed')).toBe('true')

    await button.trigger('click')
    expect(store.isFavorite('inception-2010')).toBe(false)
    expect(button.attributes('aria-pressed')).toBe('false')
  })
})
