import { isCreditedPerson, isMovieSummary } from '@/types/movie'
import type { MovieDetails, MovieSearchParams, MovieSummary, Paginated } from '@/types/movie'
import { apiClient } from './client'
import { AppError, isCancelledRequest, toAppError } from './errors'

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((item) => typeof item === 'string')
}

/** Optional list of people: missing, or an array of valid `CreditedPerson` entries. */
function isOptionalPeople(value: unknown): boolean {
  return value === undefined || (Array.isArray(value) && value.every(isCreditedPerson))
}

function isMovieDetails(value: unknown): value is MovieDetails {
  return (
    isMovieSummary(value) &&
    isObject(value) &&
    typeof value.plot === 'string' &&
    typeof value.director === 'string' &&
    isStringArray(value.cast) &&
    isStringArray(value.genres) &&
    typeof value.rating === 'number' &&
    isOptionalPeople(value.directors) &&
    isOptionalPeople(value.castMembers)
  )
}

function isMovieSummaryPage(value: unknown): value is Paginated<MovieSummary> {
  return (
    isObject(value) &&
    Array.isArray(value.items) &&
    value.items.every(isMovieSummary) &&
    typeof value.total === 'number' &&
    typeof value.page === 'number' &&
    typeof value.pageSize === 'number'
  )
}

/** Rethrows cancellations unchanged (they are not failures) and maps everything else. */
function rethrow(error: unknown): never {
  if (isCancelledRequest(error)) throw error
  throw toAppError(error)
}

/**
 * Searches movies by title (case-insensitive), optionally narrowed by filters.
 * An empty query with filters lists every movie matching the filters.
 * @param params - Title text, 1-based page (default 1) and optional genre, year and rating filters.
 * @param signal - Aborts the request; an aborted request rejects with a cancellation, not an `AppError`.
 * @throws {AppError} `network`, `server` (also for an unexpected response shape).
 */
export async function searchMovies(
  { query, page = 1, genres, yearFrom, yearTo, minRating }: MovieSearchParams,
  signal?: AbortSignal,
): Promise<Paginated<MovieSummary>> {
  try {
    const { data } = await apiClient.get<unknown>('/movies', {
      // Unset filters are left out of the request (Axios drops `undefined` values).
      params: {
        query,
        page,
        genres: genres?.length ? genres : undefined,
        yearFrom: yearFrom ?? undefined,
        yearTo: yearTo ?? undefined,
        minRating: minRating ?? undefined,
      },
      signal,
    })
    if (!isMovieSummaryPage(data)) throw new AppError('server')
    return data
  } catch (error) {
    rethrow(error)
  }
}

/**
 * Lists every genre that movies can have, sorted alphabetically (for the genre filter).
 * @param signal - Aborts the request; an aborted request rejects with a cancellation, not an `AppError`.
 * @throws {AppError} `network`, `server` (also for an unexpected response shape).
 */
export async function getGenres(signal?: AbortSignal): Promise<string[]> {
  try {
    const { data } = await apiClient.get<unknown>('/genres', { signal })
    if (!isStringArray(data)) throw new AppError('server')
    return data
  } catch (error) {
    rethrow(error)
  }
}

/**
 * Loads the full details of one movie.
 * @param id - Movie ID, e.g. `inception-2010`.
 * @param signal - Aborts the request; an aborted request rejects with a cancellation, not an `AppError`.
 * @throws {AppError} `notFound` for an unknown ID, `network`, `server`.
 */
export async function getMovieById(id: string, signal?: AbortSignal): Promise<MovieDetails> {
  try {
    const { data } = await apiClient.get<unknown>(`/movies/${encodeURIComponent(id)}`, { signal })
    if (!isMovieDetails(data)) throw new AppError('server')
    return data
  } catch (error) {
    rethrow(error)
  }
}
