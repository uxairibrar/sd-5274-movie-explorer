import { describe, it, expect } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'

import App from '../App.vue'
import router from '../router'

describe('App', () => {
  it('renders the home page with onyx components', async () => {
    await router.push('/')
    await router.isReady()

    const wrapper = mount(App, { global: { plugins: [router] } })
    await flushPromises()

    expect(wrapper.find('header').text()).toContain('Movie Explorer')
    expect(wrapper.find('main .page-title-bar h1').text()).toBe('Movies')
    expect(wrapper.findAll('h1')).toHaveLength(1)
    expect(wrapper.findAll('main')).toHaveLength(1)
    expect(wrapper.find('.onyx-headline').exists()).toBe(true)
    expect(wrapper.find('.onyx-icon').exists()).toBe(true)
  })

  it('puts the navigation in a sidebar next to the page content', async () => {
    await router.push('/')
    await router.isReady()

    const wrapper = mount(App, { global: { plugins: [router] } })
    await flushPromises()

    expect(wrapper.find('aside nav').text()).toContain('Favorites')
    expect(wrapper.find('header nav').exists()).toBe(false)
    expect(wrapper.find('main').exists()).toBe(true)
  })
})
