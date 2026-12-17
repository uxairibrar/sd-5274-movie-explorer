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
    expect(wrapper.find('main h1').text()).toBe('Search movies')
    expect(wrapper.find('.onyx-headline').exists()).toBe(true)
    expect(wrapper.find('.onyx-icon').exists()).toBe(true)
  })
})
