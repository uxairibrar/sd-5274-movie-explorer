import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import { defineComponent, nextTick } from 'vue'
import { createMemoryHistory, createRouter } from 'vue-router'

import { searchMovies } from '@/api/movieApi'
import { NO_FILTERS } from '@/types/movie'
import type { MovieFilters } from '@/types/movie'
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

  it('lists every movie, page 1, when nothing is searched or filtered', async () => {
    const { search } = await setup()

    expect(searchMovies).toHaveBeenCalledTimes(1)
    expect(searchMovies).toHaveBeenLastCalledWith(
      expect.objectContaining({ query: '', page: 1 }),
      expect.any(AbortSignal),
    )
    expect(search.total.value).toBe(50)
    expect(search.results.value).toHaveLength(8)
  })

  it('sends a single request once typing stops and writes the query to the URL', async () => {
    const { search, router } = await setup()
    // The page starts by listing every movie; only the typing requests are counted below.
    vi.mocked(searchMovies).mockClear()

    for (const text of ['m', 'ma', 'matrix']) {
      search.query.value = text
      await nextTick()
      vi.advanceTimersByTime(DEFAULT_DEBOUNCE_MS - 1)
    }
    expect(searchMovies).not.toHaveBeenCalled()

    vi.advanceTimersByTime(1)
    await flushPromises()

    expect(searchMovies).toHaveBeenCalledTimes(1)
    expect(searchMovies).toHaveBeenCalledWith(
      expect.objectContaining({ query: 'matrix', page: 1 }),
      expect.any(AbortSignal),
    )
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

    expect(searchMovies).toHaveBeenCalledWith(
      expect.objectContaining({ query: 'alien', page: 1 }),
      expect.any(AbortSignal),
    )
    expect(router.currentRoute.value.query).toEqual({ q: 'alien' })
  })

  it('treats a whitespace-only query as no query', async () => {
    const { search, router } = await setup()

    await typeAndWait(search, '   ')

    expect(searchMovies).toHaveBeenCalledTimes(1)
    expect(router.currentRoute.value.query).toEqual({})
    expect(search.total.value).toBe(50)
  })

  it('lists every movie again and removes q from the URL when the query is emptied', async () => {
    const { search, router } = await setup('/?q=matrix')

    await typeAndWait(search, '')

    expect(router.currentRoute.value.query).toEqual({})
    expect(search.total.value).toBe(50)
  })

  it('reports no results for a query without matches', async () => {
    const { search } = await setup('/?q=zzzz')

    expect(search.hasResults.value).toBe(false)
    expect(search.error.value).toBeNull()
  })

  it('exposes a user-friendly error and retries the same search', async () => {
    const { search } = await setup('/?q=error')

    expect(search.error.value?.kind).toBe('server')

    await search.retry()
    expect(searchMovies).toHaveBeenCalledTimes(2)
    expect(searchMovies).toHaveBeenLastCalledWith(
      expect.objectContaining({ query: 'error', page: 1 }),
      expect.any(AbortSignal),
    )
  })

  describe('pagination', () => {
    it('reads the page from the URL and reports the visible range', async () => {
      const { search } = await setup('/?q=a&page=2')

      expect(searchMovies).toHaveBeenCalledWith(
        expect.objectContaining({ query: 'a', page: 2 }),
        expect.any(AbortSignal),
      )
      expect(search.page.value).toBe(2)
      expect(search.range.value).toEqual({ start: 9, end: 16 })
    })

    it('computes the number of pages', async () => {
      const many = await setup('/?q=a')
      expect(many.search.pageCount.value).toBe(Math.ceil(many.search.total.value / 8))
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
      expect(searchMovies).toHaveBeenLastCalledWith(
        expect.objectContaining({ query: 'a', page: 2 }),
        expect.any(AbortSignal),
      )
      expect(search.range.value.start).toBe(9)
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
      expect(searchMovies).toHaveBeenLastCalledWith(
        expect.objectContaining({ query: 'the', page: 1 }),
        expect.any(AbortSignal),
      )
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

  describe('filters', () => {
    /** Changes the filter controls and waits for the debounce, the URL update and the response. */
    async function filterAndWait(
      search: ReturnType<typeof useMovieSearch>,
      changes: Partial<MovieFilters>,
    ) {
      search.filters.value = { ...search.filters.value, ...changes }
      await nextTick()
      vi.advanceTimersByTime(DEFAULT_DEBOUNCE_MS)
      await flushPromises()
    }

    it('starts without filters', async () => {
      const { search } = await setup()

      expect(search.filters.value).toEqual(NO_FILTERS)
      expect(search.hasFilters.value).toBe(false)
    })

    it('reads the filters from the URL and searches with them', async () => {
      const { search } = await setup(
        '/?q=a&genre=Horror&genre=Action&yearFrom=1980&yearTo=1999&minRating=8.5',
      )

      expect(search.filters.value).toEqual({
        genres: ['Action', 'Horror'],
        yearFrom: 1980,
        yearTo: 1999,
        minRating: 8.5,
      })
      expect(searchMovies).toHaveBeenCalledWith(
        {
          query: 'a',
          page: 1,
          genres: ['Action', 'Horror'],
          yearFrom: 1980,
          yearTo: 1999,
          minRating: 8.5,
        },
        expect.any(AbortSignal),
      )
    })

    it('writes changed filters to the URL once changes pause and searches with them', async () => {
      const { search, router } = await setup('/?q=a')

      await filterAndWait(search, { genres: ['Horror'], minRating: 8 })

      expect(router.currentRoute.value.query).toEqual({ q: 'a', genre: ['Horror'], minRating: '8' })
      expect(searchMovies).toHaveBeenLastCalledWith(
        expect.objectContaining({ query: 'a', genres: ['Horror'], minRating: 8 }),
        expect.any(AbortSignal),
      )
    })

    it('searches with filters alone, without a title', async () => {
      const { search } = await setup()

      await filterAndWait(search, { genres: ['Horror'] })

      expect(search.hasResults.value).toBe(true)
      expect(searchMovies).toHaveBeenLastCalledWith(
        expect.objectContaining({ query: '', genres: ['Horror'] }),
        expect.any(AbortSignal),
      )
    })

    it('goes back to page 1 when a filter changes', async () => {
      const { search, router } = await setup('/?q=a&page=2')

      await filterAndWait(search, { yearFrom: 1990 })

      expect(router.currentRoute.value.query).toEqual({ q: 'a', yearFrom: '1990' })
    })

    it('swaps a reversed year range', async () => {
      const { search } = await setup('/?yearFrom=2000&yearTo=1980')

      expect(search.filters.value).toMatchObject({ yearFrom: 1980, yearTo: 2000 })
    })

    it('ignores invalid filter values in the URL', async () => {
      const { search } = await setup('/?q=a&yearFrom=abc&minRating=')

      expect(search.hasFilters.value).toBe(false)
    })

    it('clears every filter but keeps the title search', async () => {
      const { search, router } = await setup('/?q=a&genre=Horror&minRating=8')

      search.clearFilters()
      await nextTick()
      vi.advanceTimersByTime(DEFAULT_DEBOUNCE_MS)
      await flushPromises()

      expect(router.currentRoute.value.query).toEqual({ q: 'a' })
      expect(search.hasFilters.value).toBe(false)
    })

    it('lists every movie again when the title and all filters are cleared', async () => {
      const { search } = await setup('/?genre=Horror')

      search.clearFilters()
      await nextTick()
      vi.advanceTimersByTime(DEFAULT_DEBOUNCE_MS)
      await flushPromises()

      expect(search.total.value).toBe(50)
    })
  })
})
