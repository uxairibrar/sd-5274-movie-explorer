import { describe, expect, it } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'

import router from '@/router'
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
})
