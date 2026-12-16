import type { MovieDetails, MovieSummary, Paginated } from '@/types/movie'
import { apiClient } from './client'
import { AppError, isCancelledRequest, toAppError } from './errors'

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((item) => typeof item === 'string')
}

function isMovieSummary(value: unknown): value is MovieSummary {
  return (
    isObject(value) &&
    typeof value.id === 'string' &&
    typeof value.title === 'string' &&
    typeof value.releaseDate === 'string' &&
    typeof value.posterUrl === 'string'
  )
}

function isMovieDetails(value: unknown): value is MovieDetails {
  return (
    isMovieSummary(value) &&
    isObject(value) &&
    typeof value.plot === 'string' &&
    typeof value.director === 'string' &&
    isStringArray(value.cast) &&
    isStringArray(value.genres) &&
    typeof value.rating === 'number'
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
 * Searches movies by title (case-insensitive).
 * @param query - Text to look for in the title.
 * @param page - 1-based page number.
 * @param signal - Aborts the request; an aborted request rejects with a cancellation, not an `AppError`.
 * @throws {AppError} `network`, `server` (also for an unexpected response shape).
 */
export async function searchMovies(
  query: string,
  page = 1,
  signal?: AbortSignal,
): Promise<Paginated<MovieSummary>> {
  try {
    const { data } = await apiClient.get<unknown>('/movies', { params: { query, page }, signal })
    if (!isMovieSummaryPage(data)) throw new AppError('server')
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
