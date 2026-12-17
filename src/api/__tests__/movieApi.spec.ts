import { AxiosError, AxiosHeaders } from 'axios'
import type { AxiosResponse, InternalAxiosRequestConfig } from 'axios'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { apiClient } from '../client'
import { AppError, isCancelledRequest } from '../errors'
import { MOCK_PAGE_SIZE } from '../mock/config'
import { MOVIE_GENRES, movies } from '../mock/movies'
import { getGenres, getMovieById, searchMovies } from '../movieApi'

const config: InternalAxiosRequestConfig = { headers: new AxiosHeaders() }

function okResponse(data: unknown): AxiosResponse<unknown> {
  return { status: 200, statusText: 'OK', headers: {}, config, data }
}

/** Resolves to the error a promise rejects with. */
async function rejectionOf(promise: Promise<unknown>): Promise<unknown> {
  try {
    await promise
  } catch (error) {
    return error
  }
  throw new Error('Expected the promise to reject')
}

afterEach(() => {
  vi.restoreAllMocks()
})

describe('searchMovies', () => {
  it('returns a page of matching movie summaries', async () => {
    const result = await searchMovies({ query: 'matrix' })

    expect(result).toEqual({
      items: [
        {
          id: 'the-matrix-1999',
          title: 'The Matrix',
          releaseDate: '1999-03-31',
          posterUrl: movies.find((movie) => movie.id === 'the-matrix-1999')?.posterUrl,
        },
      ],
      total: 1,
      page: 1,
      pageSize: MOCK_PAGE_SIZE,
    })
  })

  it('matches titles case-insensitively and anywhere in the title', async () => {
    const result = await searchMovies({ query: 'ALIEN' })
    expect(result.items.map((movie) => movie.id)).toEqual(['alien-1979', 'aliens-1986'])
  })

  it('returns an empty page when nothing matches', async () => {
    const result = await searchMovies({ query: 'no such movie' })
    expect(result.items).toEqual([])
    expect(result.total).toBe(0)
  })

  it('splits many matches into pages of MOCK_PAGE_SIZE', async () => {
    const all = movies.filter((movie) => movie.title.toLowerCase().includes('a'))
    const lastPage = Math.ceil(all.length / MOCK_PAGE_SIZE)

    const first = await searchMovies({ query: 'a', page: 1 })
    expect(first.items).toHaveLength(MOCK_PAGE_SIZE)
    expect(first).toMatchObject({ total: all.length, page: 1, pageSize: MOCK_PAGE_SIZE })

    const last = await searchMovies({ query: 'a', page: lastPage })
    expect(last.items).toHaveLength(all.length - (lastPage - 1) * MOCK_PAGE_SIZE)
    expect(last.page).toBe(lastPage)
  })

  it('returns different movies on different pages, together covering every match', async () => {
    const all = movies.filter((movie) => movie.title.toLowerCase().includes('a'))
    const pages = Math.ceil(all.length / MOCK_PAGE_SIZE)

    const ids: string[] = []
    for (let page = 1; page <= pages; page++) {
      ids.push(...(await searchMovies({ query: 'a', page })).items.map((movie) => movie.id))
    }

    expect(new Set(ids).size).toBe(all.length)
  })

  it('returns an empty page beyond the last page', async () => {
    const result = await searchMovies({ query: 'the', page: 99 })
    expect(result.items).toEqual([])
    expect(result.page).toBe(99)
    expect(result.total).toBeGreaterThan(0)
  })

  it('finds every movie in the dataset by its title', async () => {
    for (const movie of movies) {
      const result = await searchMovies({ query: movie.title })
      expect(result.items.map((item) => item.id)).toContain(movie.id)
    }
  })

  describe('filters', () => {
    /** Every movie in the dataset matching `predicate`, as IDs. */
    function idsWhere(predicate: (movie: (typeof movies)[number]) => boolean) {
      return movies.filter(predicate).map((movie) => movie.id)
    }

    /** All matching IDs across every page. */
    async function allIds(params: Parameters<typeof searchMovies>[0]) {
      const ids: string[] = []
      for (let page = 1; ; page++) {
        const result = await searchMovies({ ...params, page })
        ids.push(...result.items.map((movie) => movie.id))
        if (page * result.pageSize >= result.total) return ids
      }
    }

    it('filters by genre, matching any of the selected genres', async () => {
      expect(await allIds({ query: '', genres: ['Horror', 'War'] })).toEqual(
        idsWhere((movie) => movie.genres.includes('Horror') || movie.genres.includes('War')),
      )
    })

    it('filters by release year range, inclusive', async () => {
      const year = (movie: (typeof movies)[number]) => Number(movie.releaseDate.slice(0, 4))

      expect(await allIds({ query: '', yearFrom: 1980, yearTo: 1989 })).toEqual(
        idsWhere((movie) => year(movie) >= 1980 && year(movie) <= 1989),
      )
    })

    it('filters by minimum rating, inclusive', async () => {
      expect(await allIds({ query: '', minRating: 8.5 })).toEqual(
        idsWhere((movie) => movie.rating >= 8.5),
      )
    })

    it('combines the title search with every filter', async () => {
      const result = await searchMovies({
        query: 'alien',
        genres: ['Horror'],
        yearFrom: 1970,
        yearTo: 1980,
        minRating: 8,
      })

      expect(result.items.map((movie) => movie.id)).toEqual(['alien-1979'])
    })

    it('lists every movie for an empty query without filters', async () => {
      expect((await searchMovies({ query: '' })).total).toBe(movies.length)
    })

    it('ignores invalid filter values', async () => {
      const result = await searchMovies({ query: '', yearFrom: Number.NaN, minRating: Number.NaN })

      expect(result.total).toBe(movies.length)
    })
  })

  it('throws a server AppError for the query "error"', async () => {
    const error = await rejectionOf(searchMovies({ query: 'error' }))
    expect(error).toBeInstanceOf(AppError)
    expect(error).toMatchObject({ kind: 'server' })
  })

  it('throws a network AppError when there is no connection', async () => {
    vi.spyOn(apiClient, 'get').mockRejectedValueOnce(
      new AxiosError('Network Error', AxiosError.ERR_NETWORK, config, {}),
    )
    const error = await rejectionOf(searchMovies({ query: 'matrix' }))
    expect(error).toMatchObject({ kind: 'network' })
  })

  it('throws a server AppError for a malformed response', async () => {
    vi.spyOn(apiClient, 'get').mockResolvedValueOnce(okResponse({ unexpected: true }))
    const error = await rejectionOf(searchMovies({ query: 'matrix' }))
    expect(error).toMatchObject({ kind: 'server' })
  })

  it('rejects an aborted request with a cancellation, not an AppError', async () => {
    const controller = new AbortController()
    controller.abort()
    const error = await rejectionOf(searchMovies({ query: 'matrix' }, controller.signal))
    expect(error).not.toBeInstanceOf(AppError)
    expect(isCancelledRequest(error)).toBe(true)
  })
})

describe('getMovieById', () => {
  it('returns the full details of a movie', async () => {
    const movie = await getMovieById('inception-2010')

    expect(movie).toMatchObject({
      id: 'inception-2010',
      title: 'Inception',
      director: 'Christopher Nolan',
    })
    expect(movie.plot).not.toBe('')
    expect(movie.cast.length).toBeGreaterThan(0)
    expect(movie.genres.length).toBeGreaterThan(0)
    expect(typeof movie.rating).toBe('number')
  })

  it('loads every movie in the dataset', async () => {
    for (const movie of movies) {
      await expect(getMovieById(movie.id)).resolves.toEqual(movie)
    }
  })

  it.each(['does-not-exist', '%E0'])('throws a notFound AppError for the ID "%s"', async (id) => {
    const error = await rejectionOf(getMovieById(id))
    expect(error).toBeInstanceOf(AppError)
    expect(error).toMatchObject({ kind: 'notFound' })
  })

  it('throws a server AppError for the ID "error"', async () => {
    const error = await rejectionOf(getMovieById('error'))
    expect(error).toMatchObject({ kind: 'server' })
  })

  it('rejects an aborted request with a cancellation, not an AppError', async () => {
    const controller = new AbortController()
    controller.abort()
    const error = await rejectionOf(getMovieById('inception-2010', controller.signal))
    expect(isCancelledRequest(error)).toBe(true)
  })
})

describe('mock backend', () => {
  it('returns 404 for an unknown route', async () => {
    const error = await rejectionOf(apiClient.get('/unknown'))
    expect(error).toMatchObject({ response: { status: 404 } })
  })
})

describe('getGenres', () => {
  it("returns the dataset's genre list, sorted alphabetically", async () => {
    const genres = await getGenres()

    expect(genres).toEqual([...MOVIE_GENRES].sort((a, b) => a.localeCompare(b)))
  })

  it('includes every genre that a movie has', async () => {
    const genres = await getGenres()

    for (const movie of movies) expect(genres).toEqual(expect.arrayContaining(movie.genres))
  })
})
