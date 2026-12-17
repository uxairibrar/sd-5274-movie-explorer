import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { defineComponent, h } from 'vue'
import { flushPromises, mount } from '@vue/test-utils'
import type { VueWrapper } from '@vue/test-utils'

import { mockMatchMedia } from '@/__tests__/matchMedia'
import App from '@/App.vue'
import { provideSidebar } from '@/composables/useSidebar'
import type { SidebarContext } from '@/composables/useSidebar'
import router from '@/router'
import { useFavoritesStore } from '@/stores/favorites'
import AppSidebar from '../AppSidebar.vue'

let sidebar: SidebarContext | undefined

/** Mounts the sidebar with the shared state, like `App.vue` provides it. */
async function mountSidebar(path = '/') {
  await router.push(path)
  await router.isReady()
  const Host = defineComponent({
    setup() {
      sidebar = provideSidebar()
      return () => h(AppSidebar)
    },
  })
  const wrapper = mount(Host, { global: { plugins: [router] }, attachTo: document.body })
  await flushPromises()
  return wrapper
}

/** Mounts the whole app, so pages can fill the sidebar's filter area. */
async function mountApp(path: string) {
  await router.push(path)
  await router.isReady()
  const wrapper = mount(App, { global: { plugins: [router] }, attachTo: document.body })
  await flushPromises()
  return wrapper
}

function navLink(wrapper: VueWrapper, name: string) {
  return wrapper
    .find('aside nav')
    .findAll('a')
    .find((link) => link.text().includes(name))
}

describe('AppSidebar', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
    document.body.innerHTML = ''
  })

  it('is a labelled aside with the main navigation', async () => {
    const wrapper = await mountSidebar()

    expect(wrapper.find('aside').attributes('aria-label')).toBe('Menu')
    expect(wrapper.find('aside nav').attributes('aria-label')).toBe('Main navigation')
    expect(navLink(wrapper, 'Home')?.attributes('href')).toBe('/')
    expect(navLink(wrapper, 'Favorites')?.attributes('href')).toBe('/favorites')
    wrapper.unmount()
  })

  it('highlights the current page', async () => {
    const wrapper = await mountSidebar('/favorites')

    expect(navLink(wrapper, 'Favorites')?.attributes('aria-current')).toBe('page')
    expect(navLink(wrapper, 'Home')?.attributes('aria-current')).toBeUndefined()
    wrapper.unmount()
  })

  it('shows no count while there are no favorites', async () => {
    const wrapper = await mountSidebar()

    expect(navLink(wrapper, 'Favorites')?.text().trim()).toBe('Favorites')
    wrapper.unmount()
  })

  it('shows the number of favorites, also in the link text for screen readers', async () => {
    const store = useFavoritesStore()
    store.addFavorite({ id: 'a', title: 'A', releaseDate: '2000-01-01', posterUrl: '/a.svg' })
    store.addFavorite({ id: 'b', title: 'B', releaseDate: '2000-01-01', posterUrl: '/b.svg' })

    const wrapper = await mountSidebar()
    const favorites = navLink(wrapper, 'Favorites')

    const badge = favorites?.find('.app-sidebar__badge')
    expect(badge?.text()).toBe('2')
    expect(badge?.attributes('aria-hidden')).toBe('true')
    expect(favorites?.find('.onyx-visually-hidden').text()).toBe(', 2 movies')
    wrapper.unmount()
  })

  it('shows the search field and filters on the search page only', async () => {
    const wrapper = await mountApp('/')
    expect(wrapper.find('aside [role="search"] input').exists()).toBe(true)
    expect(wrapper.find('aside').text()).toContain('Filters')
    expect(wrapper.find('main [role="search"]').exists()).toBe(false)
    expect(wrapper.find('main').text()).not.toContain('Filters')

    await router.push('/favorites')
    await flushPromises()
    expect(wrapper.find('aside [role="search"]').exists()).toBe(false)
    expect(wrapper.find('aside').text()).not.toContain('Filters')
    wrapper.unmount()
  })

  describe('on narrow screens', () => {
    // jsdom has no modal dialogs; these stand-ins only toggle `open`, as the browser would.
    beforeEach(() => {
      HTMLDialogElement.prototype.showModal = function () {
        this.setAttribute('open', '')
      }
      HTMLDialogElement.prototype.close = function () {
        this.removeAttribute('open')
      }
    })

    afterEach(() => {
      Reflect.deleteProperty(HTMLDialogElement.prototype, 'showModal')
      Reflect.deleteProperty(HTMLDialogElement.prototype, 'close')
    })

    it('is a drawer that is closed at first and opens on request', async () => {
      mockMatchMedia(true)
      const wrapper = await mountSidebar()
      expect(wrapper.find('aside').exists()).toBe(false)
      expect(wrapper.find('dialog[open]').exists()).toBe(false)

      sidebar?.toggle()
      await flushPromises()

      expect(wrapper.find('dialog[open]').exists()).toBe(true)
      expect(wrapper.find('dialog nav').text()).toContain('Favorites')
      wrapper.unmount()
    })

    it('closes after going to another page', async () => {
      mockMatchMedia(true)
      const wrapper = await mountSidebar()
      sidebar?.toggle()
      await flushPromises()

      await router.push('/favorites')
      await flushPromises()

      expect(sidebar?.open.value).toBe(false)
      expect(wrapper.find('dialog[open]').exists()).toBe(false)
      wrapper.unmount()
    })

    it('keeps the search field on the page and puts only the filters in the drawer', async () => {
      mockMatchMedia(true)
      const wrapper = await mountApp('/')
      expect(wrapper.find('main [role="search"] input').exists()).toBe(true)

      await wrapper.find('button[aria-controls="app-sidebar"]').trigger('click')
      await flushPromises()

      const drawer = wrapper.find('dialog[open]')
      expect(drawer.text()).toContain('Filters')
      expect(drawer.find('[role="search"]').exists()).toBe(false)
      wrapper.unmount()
    })

    it('stays open while filters change the URL', async () => {
      mockMatchMedia(true)
      const wrapper = await mountSidebar()
      sidebar?.toggle()
      await flushPromises()

      await router.replace({ query: { genre: 'Drama' } })
      await flushPromises()

      expect(sidebar?.open.value).toBe(true)
      expect(wrapper.find('dialog[open]').exists()).toBe(true)
      wrapper.unmount()
    })
  })
})
