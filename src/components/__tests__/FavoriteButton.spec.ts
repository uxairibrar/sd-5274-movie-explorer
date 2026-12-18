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
  it('shows a visible "Favorite" text with showLabel, and toggles the same way', async () => {
    const store = useFavoritesStore()
    const wrapper = mount(FavoriteButton, { props: { movie, showLabel: true } })
    const button = wrapper.find('button')

    expect(button.text()).toBe('Favorite')
    // The visible text is part of the accessible name (WCAG 2.5.3).
    expect(button.attributes('aria-label')).toBe('Favorite: Inception')
    expect(button.attributes('aria-pressed')).toBe('false')

    await button.trigger('click')
    expect(store.isFavorite('inception-2010')).toBe(true)
    expect(button.attributes('aria-pressed')).toBe('true')
  })
})
