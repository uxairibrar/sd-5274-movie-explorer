import { describe, expect, it } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'

import router from '@/router'
import { useFavoritesStore } from '@/stores/favorites'
import AppHeader from '../AppHeader.vue'

async function mountHeader() {
  await router.push('/')
  await router.isReady()
  const wrapper = mount(AppHeader, { global: { plugins: [router] } })
  await flushPromises()
  return wrapper
}

describe('AppHeader', () => {
  it('renders the app name inside a header landmark', async () => {
    const wrapper = await mountHeader()

    expect(wrapper.find('header').exists()).toBe(true)
    expect(wrapper.text()).toContain('Movie Explorer')
  })

  it('links to the search and favorites pages inside a nav landmark', async () => {
    const wrapper = await mountHeader()
    const links = wrapper.find('nav').findAll('a')

    const search = links.find((link) => link.text().includes('Search'))
    const favorites = links.find((link) => link.text().includes('Favorites'))
    expect(search?.attributes('href')).toBe('/')
    expect(favorites?.attributes('href')).toBe('/favorites')
  })

  it('shows no count while there are no favorites', async () => {
    const wrapper = await mountHeader()
    const favorites = wrapper.findAll('a').find((link) => link.text().includes('Favorites'))

    expect(favorites?.text().trim()).toBe('Favorites')
  })

  it('shows the number of favorites, also in the link text for screen readers', async () => {
    const store = useFavoritesStore()
    store.addFavorite({ id: 'a', title: 'A', releaseDate: '2000-01-01', posterUrl: '/a.svg' })
    store.addFavorite({ id: 'b', title: 'B', releaseDate: '2000-01-01', posterUrl: '/b.svg' })

    const wrapper = await mountHeader()
    const favorites = wrapper.findAll('a').find((link) => link.text().includes('Favorites'))

    const badge = favorites?.find('.app-header__badge')
    expect(badge?.text()).toBe('2')
    expect(badge?.attributes('aria-hidden')).toBe('true')
    expect(favorites?.find('.onyx-visually-hidden').text()).toBe(', 2 movies')
  })
})
