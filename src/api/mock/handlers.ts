import type { AxiosInstance, AxiosRequestConfig } from 'axios'
import MockAdapter from 'axios-mock-adapter'
import type { MovieDetails, MovieSummary, Paginated } from '@/types/movie'
import { MOCK_ERROR_TRIGGER, MOCK_LATENCY_MS, MOCK_PAGE_SIZE } from './config'
import { movies } from './movies'

type MockResponse = [status: number, data?: unknown]

/** Waits a random time within `MOCK_LATENCY_MS` to simulate the network. */
function simulateLatency(): Promise<void> {
  const { min, max } = MOCK_LATENCY_MS
  const ms = min + Math.random() * (max - min)
  return ms > 0 ? new Promise((resolve) => setTimeout(resolve, ms)) : Promise.resolve()
}

/** Reads a query parameter as a string; anything else counts as missing. */
function readParam(config: AxiosRequestConfig, name: string): string | undefined {
  const params: unknown = config.params
  if (typeof params !== 'object' || params === null) return undefined
  const value: unknown = Reflect.get(params, name)
  if (typeof value === 'string') return value
  if (typeof value === 'number') return String(value)
  return undefined
}

function toSummary({ id, title, releaseDate, posterUrl }: MovieDetails): MovieSummary {
  return { id, title, releaseDate, posterUrl }
}

/** `GET /movies?query=&page=`: case-insensitive title search, one page of summaries. */
function searchMovies(config: AxiosRequestConfig): MockResponse {
  const query = (readParam(config, 'query') ?? '').trim().toLowerCase()
  if (query === MOCK_ERROR_TRIGGER) return [500, { message: 'Internal server error' }]

  const requestedPage = Number(readParam(config, 'page') ?? 1)
  const page = Number.isInteger(requestedPage) && requestedPage > 0 ? requestedPage : 1

  const matches = movies.filter((movie) => movie.title.toLowerCase().includes(query))
  const start = (page - 1) * MOCK_PAGE_SIZE
  const body: Paginated<MovieSummary> = {
    items: matches.slice(start, start + MOCK_PAGE_SIZE).map(toSummary),
    total: matches.length,
    page,
    pageSize: MOCK_PAGE_SIZE,
  }
  return [200, body]
}

/** `GET /movies/:id`: full details, or 404 for an unknown ID. */
function getMovie(id: string): MockResponse {
  if (id === MOCK_ERROR_TRIGGER) return [500, { message: 'Internal server error' }]
  const movie = movies.find((candidate) => candidate.id === id)
  return movie ? [200, movie] : [404, { message: 'Movie not found' }]
}

const MOVIE_BY_ID = /^\/movies\/([^/]+)$/

/**
 * Installs the mock backend on an Axios instance. Every request gets simulated latency;
 * requests to unknown routes return 404, like a real server.
 */
export function setupMockApi(instance: AxiosInstance): MockAdapter {
  const mock = new MockAdapter(instance)

  mock.onGet('/movies').reply(async (config) => {
    await simulateLatency()
    return searchMovies(config)
  })

  mock.onGet(MOVIE_BY_ID).reply(async (config) => {
    await simulateLatency()
    const encodedId = MOVIE_BY_ID.exec(config.url ?? '')?.[1] ?? ''
    try {
      return getMovie(decodeURIComponent(encodedId))
    } catch {
      // Malformed percent-encoding: no movie can have this ID.
      return [404, { message: 'Movie not found' }]
    }
  })

  mock.onAny().reply(async () => {
    await simulateLatency()
    return [404, { message: 'Not found' }]
  })

  return mock
}
