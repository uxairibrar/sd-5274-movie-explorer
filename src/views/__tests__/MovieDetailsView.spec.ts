import { describe, expect, it } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import { createRouter, createWebHistory } from 'vue-router'

import { movies } from '@/api/mock/movies'
import MovieDetailsView from '../MovieDetailsView.vue'

const Stub = { render: () => null }

/** Mounts the details view for `id`, after visiting `previousPaths` (to test the back link). */
async function mountView(id: string, previousPaths: string[] = []) {
  const router = createRouter({
    // Web history (as in the app): only it records the previous URL that the back link uses.
    history: createWebHistory(),
    routes: [
      { path: '/', name: 'home', component: Stub },
      { path: '/movie/:id', name: 'movie-details', component: Stub },
    ],
  })
  for (const path of previousPaths) await router.push(path)
  await router.push(`/movie/${id}`)
  await router.isReady()

  const wrapper = mount(MovieDetailsView, { props: { id }, global: { plugins: [router] } })
  await flushPromises()
  return wrapper
}

describe('MovieDetailsView', () => {
  it('shows every field of the movie', async () => {
    const inception = movies.find((movie) => movie.id === 'inception-2010')!
    const wrapper = await mountView('inception-2010')
    const text = wrapper.text()

    expect(wrapper.find('h2').text()).toBe('Inception')
    expect(wrapper.find('.details__intro').text()).toBe(
      'Plot, director and cast of the movie. Use the star to add it to your favorites.',
    )
    expect(text).toContain('2010')
    expect(text).toContain(inception.plot)
    expect(text).toContain(`Rating${inception.rating.toFixed(1)} / 10`)
    expect(text).toContain('Christopher Nolan')
    for (const actor of inception.cast) expect(text).toContain(actor)
    for (const genre of inception.genres) expect(text).toContain(genre)
  })

  it('shows the poster with meaningful alt text', async () => {
    const img = (await mountView('inception-2010')).find('img')

    expect(img.attributes('src')).toBe('/posters/inception-2010.svg')
    expect(img.attributes('alt')).toBe('Poster of Inception')
  })

  it('falls back to the placeholder poster when the image fails to load', async () => {
    const wrapper = await mountView('inception-2010')

    await wrapper.find('img').trigger('error')

    expect(wrapper.find('img').attributes('src')).toBe('/posters/fallback.svg')
  })

  it('shows a "Movie not found" state with a link to search for an unknown ID', async () => {
    const wrapper = await mountView('does-not-exist')

    expect(wrapper.text()).toContain('Movie not found')
    expect(wrapper.find('[role="alert"]').exists()).toBe(false)
    expect(wrapper.findAll('button').some((b) => b.text().includes('Try again'))).toBe(false)
    const links = wrapper.findAll('a').map((a) => a.attributes('href'))
    expect(links).toContain('/')
  })

  it('shows an error with Retry when loading fails', async () => {
    const wrapper = await mountView('error')

    expect(wrapper.find('[role="alert"]').text()).toContain('Something went wrong')
    expect(wrapper.findAll('button').some((b) => b.text().includes('Try again'))).toBe(true)
  })

  it('links back to the empty search page when not coming from a search', async () => {
    const back = (await mountView('inception-2010', ['/movie/alien-1979'])).find('a')

    expect(back.text()).toBe('Back to search')
    expect(back.attributes('href')).toBe('/')
  })

  it('links back to the previous search results when coming from a search', async () => {
    const back = (await mountView('alien-1979', ['/?q=alien'])).find('a')

    expect(back.text()).toBe('Back to results')
    expect(back.attributes('href')).toBe('/?q=alien')
  })
})
