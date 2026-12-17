import { AxiosError, AxiosHeaders } from 'axios'
import type { AxiosResponse, InternalAxiosRequestConfig } from 'axios'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { apiClient } from '../client'
import { AppError, isCancelledRequest } from '../errors'
import { MOCK_PAGE_SIZE } from '../mock/config'
import { movies } from '../mock/movies'
import { getMovieById, searchMovies } from '../movieApi'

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
    const result = await searchMovies('matrix')

    expect(result).toEqual({
      items: [
        {
          id: 'the-matrix-1999',
          title: 'The Matrix',
          releaseDate: '1999-03-31',
          posterUrl: '/posters/the-matrix-1999.svg',
        },
      ],
      total: 1,
      page: 1,
      pageSize: MOCK_PAGE_SIZE,
    })
  })

  it('matches titles case-insensitively and anywhere in the title', async () => {
    const result = await searchMovies('ALIEN')
    expect(result.items.map((movie) => movie.id)).toEqual(['alien-1979', 'aliens-1986'])
  })

  it('returns an empty page when nothing matches', async () => {
    const result = await searchMovies('no such movie')
    expect(result.items).toEqual([])
    expect(result.total).toBe(0)
  })

  it('splits many matches into pages of MOCK_PAGE_SIZE', async () => {
    const all = movies.filter((movie) => movie.title.toLowerCase().includes('a'))
    const lastPage = Math.ceil(all.length / MOCK_PAGE_SIZE)

    const first = await searchMovies('a', 1)
    expect(first.items).toHaveLength(MOCK_PAGE_SIZE)
    expect(first).toMatchObject({ total: all.length, page: 1, pageSize: MOCK_PAGE_SIZE })

    const last = await searchMovies('a', lastPage)
    expect(last.items).toHaveLength(all.length - (lastPage - 1) * MOCK_PAGE_SIZE)
    expect(last.page).toBe(lastPage)
  })

  it('returns different movies on different pages, together covering every match', async () => {
    const all = movies.filter((movie) => movie.title.toLowerCase().includes('a'))
    const pages = Math.ceil(all.length / MOCK_PAGE_SIZE)

    const ids: string[] = []
    for (let page = 1; page <= pages; page++) {
      ids.push(...(await searchMovies('a', page)).items.map((movie) => movie.id))
    }

    expect(new Set(ids).size).toBe(all.length)
  })

  it('returns an empty page beyond the last page', async () => {
    const result = await searchMovies('the', 99)
    expect(result.items).toEqual([])
    expect(result.page).toBe(99)
    expect(result.total).toBeGreaterThan(0)
  })

  it('finds every movie in the dataset by its title', async () => {
    for (const movie of movies) {
      const result = await searchMovies(movie.title)
      expect(result.items.map((item) => item.id)).toContain(movie.id)
    }
  })

  it('throws a server AppError for the query "error"', async () => {
    const error = await rejectionOf(searchMovies('error'))
    expect(error).toBeInstanceOf(AppError)
    expect(error).toMatchObject({ kind: 'server' })
  })

  it('throws a network AppError when there is no connection', async () => {
    vi.spyOn(apiClient, 'get').mockRejectedValueOnce(
      new AxiosError('Network Error', AxiosError.ERR_NETWORK, config, {}),
    )
    const error = await rejectionOf(searchMovies('matrix'))
    expect(error).toMatchObject({ kind: 'network' })
  })

  it('throws a server AppError for a malformed response', async () => {
    vi.spyOn(apiClient, 'get').mockResolvedValueOnce(okResponse({ unexpected: true }))
    const error = await rejectionOf(searchMovies('matrix'))
    expect(error).toMatchObject({ kind: 'server' })
  })

  it('rejects an aborted request with a cancellation, not an AppError', async () => {
    const controller = new AbortController()
    controller.abort()
    const error = await rejectionOf(searchMovies('matrix', 1, controller.signal))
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
