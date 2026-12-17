import { describe, expect, it } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import { createMemoryHistory, createRouter } from 'vue-router'

import HomeView from '../HomeView.vue'

/** Mounts the search page at `path` with its own router. */
async function mountAt(path: string) {
  const router = createRouter({
    history: createMemoryHistory(),
    routes: [
      { path: '/', name: 'home', component: HomeView },
      { path: '/movie/:id', name: 'movie-details', component: { render: () => null } },
    ],
  })
  await router.push(path)
  await router.isReady()

  const wrapper = mount(HomeView, { global: { plugins: [router] } })
  await flushPromises()
  return { wrapper, router }
}

function button(wrapper: Awaited<ReturnType<typeof mountAt>>['wrapper'], label: string) {
  return wrapper.find(`button[aria-label="${label}"]`)
}

function titles(wrapper: Awaited<ReturnType<typeof mountAt>>['wrapper']) {
  return wrapper.findAll('li h2').map((heading) => heading.text())
}

describe('HomeView pagination', () => {
  it('shows the visible range and pagination controls when there are several pages', async () => {
    const { wrapper } = await mountAt('/?q=a')

    expect(wrapper.find('[role="status"]').text()).toMatch(/^Showing 1–9 of \d+ movies$/)
    expect(titles(wrapper)).toHaveLength(9)
    expect(button(wrapper, 'next page').exists()).toBe(true)
    expect(button(wrapper, 'previous page').exists()).toBe(true)
  })

  it('disables Previous on the first page', async () => {
    const { wrapper } = await mountAt('/?q=a')

    expect(button(wrapper, 'previous page').attributes('disabled')).toBeDefined()
    expect(button(wrapper, 'next page').attributes('disabled')).toBeUndefined()
  })

  it('goes to the next page and back with the controls', async () => {
    const { wrapper, router } = await mountAt('/?q=a')
    const firstPage = titles(wrapper)

    await button(wrapper, 'next page').trigger('click')
    await flushPromises()

    expect(router.currentRoute.value.query).toEqual({ q: 'a', page: '2' })
    expect(wrapper.find('[role="status"]').text()).toMatch(/^Showing 10–18 of/)
    expect(titles(wrapper)).not.toEqual(firstPage)

    await button(wrapper, 'previous page').trigger('click')
    await flushPromises()

    expect(router.currentRoute.value.query).toEqual({ q: 'a' })
    expect(titles(wrapper)).toEqual(firstPage)
  })

  it('disables Next on the last page', async () => {
    const { wrapper } = await mountAt('/?q=a&page=99')
    await flushPromises()

    expect(button(wrapper, 'next page').attributes('disabled')).toBeDefined()
    expect(button(wrapper, 'previous page').attributes('disabled')).toBeUndefined()
  })

  it('shows no pagination when all results fit on one page', async () => {
    const { wrapper } = await mountAt('/?q=alien')

    expect(wrapper.find('[role="status"]').text()).toBe('2 movies found')
    expect(button(wrapper, 'next page').exists()).toBe(false)
  })
})
