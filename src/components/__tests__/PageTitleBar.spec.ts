import { describe, expect, it } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'

import router from '@/router'
import PageTitleBar from '../PageTitleBar.vue'

async function mountAt(path: string) {
  await router.push(path)
  await router.isReady()
  const wrapper = mount(PageTitleBar, { global: { plugins: [router] } })
  await flushPromises()
  return wrapper
}

describe('PageTitleBar', () => {
  it.each([
    ['/', 'Movies'],
    ['/favorites', 'Favorites'],
    ['/movie/inception-2010', 'Movie details'],
    ['/does-not-exist', 'Page not found'],
  ])('shows the page title of %s as the heading', async (path, title) => {
    const wrapper = await mountAt(path)

    expect(wrapper.find('h1').text()).toBe(title)
  })

  it('updates the title when the page changes', async () => {
    const wrapper = await mountAt('/')

    await router.push('/favorites')
    await flushPromises()

    expect(wrapper.find('h1').text()).toBe('Favorites')
  })
})
