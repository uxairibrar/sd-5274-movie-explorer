import { afterEach, describe, expect, it, vi } from 'vitest'
import { defineComponent, h } from 'vue'
import { flushPromises, mount } from '@vue/test-utils'

import { mockMatchMedia } from '@/__tests__/matchMedia'
import { provideSidebar } from '@/composables/useSidebar'
import type { SidebarContext } from '@/composables/useSidebar'
import router from '@/router'
import AppHeader from '../AppHeader.vue'

let sidebar: SidebarContext | undefined

/** Mounts the header with the shared sidebar state, like `App.vue` provides it. */
async function mountHeader() {
  await router.push('/')
  await router.isReady()
  const Host = defineComponent({
    setup() {
      sidebar = provideSidebar()
      return () => h(AppHeader)
    },
  })
  const wrapper = mount(Host, { global: { plugins: [router] } })
  await flushPromises()
  return wrapper
}

describe('AppHeader', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('renders the app name, linking home, inside a header landmark', async () => {
    const wrapper = await mountHeader()

    expect(wrapper.find('header').exists()).toBe(true)
    const home = wrapper.findAll('a').find((link) => link.text().includes('Movie Explorer'))
    expect(home?.attributes('href')).toBe('/')
  })

  it('has exactly one home link, not nested in another link', async () => {
    const wrapper = await mountHeader()
    const home = wrapper.findAll('a').filter((link) => link.text().includes('Movie Explorer'))

    expect(home).toHaveLength(1)
    expect(wrapper.find('a a').exists()).toBe(false)
  })

  it('no longer contains the page navigation, which moved to the sidebar', async () => {
    const wrapper = await mountHeader()

    expect(wrapper.find('header').text()).not.toContain('Favorites')
    expect(wrapper.find('header').text()).not.toContain('Home')
  })

  it('shows no menu button on wide screens', async () => {
    mockMatchMedia(false)
    const wrapper = await mountHeader()

    expect(wrapper.find('button[aria-controls="app-sidebar"]').exists()).toBe(false)
  })

  it('opens and closes the sidebar drawer with a labelled menu button on narrow screens', async () => {
    mockMatchMedia(true)
    const wrapper = await mountHeader()
    const menu = () => wrapper.find('button[aria-controls="app-sidebar"]')

    expect(menu().attributes('aria-label')).toBe('Open menu')
    expect(menu().attributes('aria-expanded')).toBe('false')

    await menu().trigger('click')
    expect(sidebar?.open.value).toBe(true)
    expect(menu().attributes('aria-expanded')).toBe('true')

    await menu().trigger('click')
    expect(sidebar?.open.value).toBe(false)
  })
})
