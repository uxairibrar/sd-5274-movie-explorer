import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import { defineComponent, nextTick } from 'vue'
import { createMemoryHistory, createRouter } from 'vue-router'

import { searchMovies } from '@/api/movieApi'
import { DEFAULT_DEBOUNCE_MS } from '../useDebounce'
import { useMovieSearch } from '../useMovieSearch'

// The real API with the mock backend (0 ms latency in tests), wrapped so requests can be counted.
vi.mock('@/api/movieApi', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/api/movieApi')>()
  return { ...actual, searchMovies: vi.fn<typeof actual.searchMovies>(actual.searchMovies) }
})

/** Mounts a component that uses `useMovieSearch`, with its own router opened at `path`. */
async function setup(path = '/') {
  const router = createRouter({
    history: createMemoryHistory(),
    routes: [{ path: '/', name: 'home', component: { render: () => null } }],
  })
  await router.push(path)
  await router.isReady()

  let search!: ReturnType<typeof useMovieSearch>
  const Host = defineComponent({
    setup() {
      search = useMovieSearch()
      return () => null
    },
  })
  const wrapper = mount(Host, { global: { plugins: [router] } })
  await flushPromises()

  return { search, router, wrapper }
}

/** Types into the search box and waits for the debounce, the URL update and the response. */
async function typeAndWait(search: ReturnType<typeof useMovieSearch>, text: string) {
  search.query.value = text
  await nextTick()
  vi.advanceTimersByTime(DEFAULT_DEBOUNCE_MS)
  await flushPromises()
}

describe('useMovieSearch', () => {
  beforeEach(() => {
    // Only timers are faked, so promises and flushPromises keep working.
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] })
    vi.mocked(searchMovies).mockClear()
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('starts idle without sending a request', async () => {
    const { search } = await setup()

    expect(search.isIdle.value).toBe(true)
    expect(search.results.value).toEqual([])
    expect(searchMovies).not.toHaveBeenCalled()
  })

  it('sends a single request once typing stops and writes the query to the URL', async () => {
    const { search, router } = await setup()

    for (const text of ['m', 'ma', 'matrix']) {
      search.query.value = text
      await nextTick()
      vi.advanceTimersByTime(DEFAULT_DEBOUNCE_MS - 1)
    }
    expect(searchMovies).not.toHaveBeenCalled()

    vi.advanceTimersByTime(1)
    await flushPromises()

    expect(searchMovies).toHaveBeenCalledTimes(1)
    expect(searchMovies).toHaveBeenCalledWith('matrix', 1, expect.any(AbortSignal))
    expect(router.currentRoute.value.query).toEqual({ q: 'matrix' })
    expect(search.results.value.map((movie) => movie.title)).toContain('The Matrix')
    expect(search.hasResults.value).toBe(true)
  })

  it('updates the URL without adding a history entry per search', async () => {
    const { search, router } = await setup()
    const push = vi.spyOn(router, 'push')
    const replace = vi.spyOn(router, 'replace')

    await typeAndWait(search, 'alien')

    expect(replace).toHaveBeenCalled()
    expect(push).not.toHaveBeenCalled()
  })

  it('restores the query and results from the URL', async () => {
    const { search } = await setup('/?q=matrix')

    expect(search.query.value).toBe('matrix')
    expect(search.searchedQuery.value).toBe('matrix')
    expect(search.results.value.map((movie) => movie.title)).toContain('The Matrix')
  })

  it('searches again when the URL changes, e.g. on back/forward navigation', async () => {
    const { search, router } = await setup('/?q=matrix')

    await router.push('/?q=alien')
    await flushPromises()

    expect(search.query.value).toBe('alien')
    expect(search.results.value.map((movie) => movie.title)).toEqual(
      expect.arrayContaining(['Alien', 'Aliens']),
    )
  })

  it('trims the query before searching', async () => {
    const { search, router } = await setup()

    await typeAndWait(search, '  alien  ')

    expect(searchMovies).toHaveBeenCalledWith('alien', 1, expect.any(AbortSignal))
    expect(router.currentRoute.value.query).toEqual({ q: 'alien' })
  })

  it('does not search for a whitespace-only query', async () => {
    const { search, router } = await setup()

    await typeAndWait(search, '   ')

    expect(searchMovies).not.toHaveBeenCalled()
    expect(router.currentRoute.value.query).toEqual({})
    expect(search.isIdle.value).toBe(true)
  })

  it('clears the results and removes q from the URL when the query is emptied', async () => {
    const { search, router } = await setup('/?q=matrix')

    await typeAndWait(search, '')

    expect(router.currentRoute.value.query).toEqual({})
    expect(search.isIdle.value).toBe(true)
    expect(search.results.value).toEqual([])
  })

  it('reports no results for a query without matches', async () => {
    const { search } = await setup('/?q=zzzz')

    expect(search.hasResults.value).toBe(false)
    expect(search.isIdle.value).toBe(false)
    expect(search.error.value).toBeNull()
  })

  it('exposes a user-friendly error and retries the same search', async () => {
    const { search } = await setup('/?q=error')

    expect(search.error.value?.kind).toBe('server')

    await search.retry()
    expect(searchMovies).toHaveBeenCalledTimes(2)
    expect(searchMovies).toHaveBeenLastCalledWith('error', 1, expect.any(AbortSignal))
  })

  describe('pagination', () => {
    it('reads the page from the URL and reports the visible range', async () => {
      const { search } = await setup('/?q=a&page=2')

      expect(searchMovies).toHaveBeenCalledWith('a', 2, expect.any(AbortSignal))
      expect(search.page.value).toBe(2)
      expect(search.range.value).toEqual({ start: 10, end: 18 })
    })

    it('computes the number of pages', async () => {
      const many = await setup('/?q=a')
      expect(many.search.pageCount.value).toBe(Math.ceil(many.search.total.value / 9))
      expect(many.search.pageCount.value).toBeGreaterThan(1)

      const one = await setup('/?q=alien')
      expect(one.search.pageCount.value).toBe(1)
    })

    it('changes page with a new history entry and loads that page', async () => {
      const { search, router } = await setup('/?q=a')
      const push = vi.spyOn(router, 'push')

      search.setPage(2)
      await flushPromises()

      expect(push).toHaveBeenCalled()
      expect(router.currentRoute.value.query).toEqual({ q: 'a', page: '2' })
      expect(searchMovies).toHaveBeenLastCalledWith('a', 2, expect.any(AbortSignal))
      expect(search.range.value.start).toBe(10)
    })

    it('leaves page 1 out of the URL', async () => {
      const { search, router } = await setup('/?q=a&page=3')

      search.setPage(1)
      await flushPromises()

      expect(router.currentRoute.value.query).toEqual({ q: 'a' })
    })

    it('goes back to page 1 for a new search', async () => {
      const { search, router } = await setup('/?q=a&page=3')

      await typeAndWait(search, 'the')

      expect(router.currentRoute.value.query).toEqual({ q: 'the' })
      expect(searchMovies).toHaveBeenLastCalledWith('the', 1, expect.any(AbortSignal))
    })

    it('treats an invalid page as page 1 and removes it from the URL', async () => {
      const { search, router } = await setup('/?q=a&page=abc')

      expect(search.page.value).toBe(1)
      expect(router.currentRoute.value.query).toEqual({ q: 'a' })
    })

    it('jumps to the last page when the requested page is beyond it', async () => {
      const { search, router } = await setup('/?q=a&page=99')
      await flushPromises()

      const lastPage = String(search.pageCount.value)
      expect(router.currentRoute.value.query).toEqual({ q: 'a', page: lastPage })
      expect(search.hasResults.value).toBe(true)
    })
  })
})
