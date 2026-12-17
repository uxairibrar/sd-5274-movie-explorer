/** A movie as shown in search results and the favorites list. */
export interface MovieSummary {
  /** Readable slug, e.g. `inception-2010`. */
  id: string
  title: string
  /** ISO date, `YYYY-MM-DD`. */
  releaseDate: string
  /** Poster image URL, hotlinked from Wikimedia (D-009). */
  posterUrl: string
}

/** A movie with every field, as shown on the details page. */
/** A director or cast member, with a photo when one is available. */
export interface CreditedPerson {
  name: string
  /** Image URL, or `null` when there is no photo (the UI shows initials). */
  imageUrl: string | null
}

export interface MovieDetails extends MovieSummary {
  plot: string
  director: string
  cast: string[]
  genres: string[]
  /** Rating from 0 to 10 with one decimal. */
  rating: number
  /** Directors with photos (some movies have two). Optional: `director` stays the plain name. */
  directors?: CreditedPerson[]
  /** Cast with photos, in the same order as `cast`. */
  castMembers?: CreditedPerson[]
}

/** Whether a value is a `CreditedPerson`. */
export function isCreditedPerson(value: unknown): value is CreditedPerson {
  if (typeof value !== 'object' || value === null) return false
  const candidate: Record<string, unknown> = { ...value }
  return (
    typeof candidate.name === 'string' &&
    (candidate.imageUrl === null || typeof candidate.imageUrl === 'string')
  )
}

/** One page of a list response (D-004). */
export interface Paginated<T> {
  items: T[]
  /** Number of matches across all pages. */
  total: number
  /** 1-based page number. */
  page: number
  pageSize: number
}

/** Whether `value` has every `MovieSummary` field with the right type (extra fields are allowed). */
export function isMovieSummary(value: unknown): value is MovieSummary {
  if (typeof value !== 'object' || value === null) return false
  const candidate = value as Record<string, unknown>
  return (
    typeof candidate.id === 'string' &&
    typeof candidate.title === 'string' &&
    typeof candidate.releaseDate === 'string' &&
    typeof candidate.posterUrl === 'string'
  )
}

/** Copies only the `MovieSummary` fields, e.g. to store a `MovieDetails` as a summary (D-003). */
export function toMovieSummary({ id, title, releaseDate, posterUrl }: MovieSummary): MovieSummary {
  return { id, title, releaseDate, posterUrl }
}

/** Advanced search filters (#16). `null` or an empty list means "no restriction". */
export interface MovieFilters {
  /** Movies with at least one of these genres. */
  genres: string[]
  /** Earliest release year, inclusive. */
  yearFrom: number | null
  /** Latest release year, inclusive. */
  yearTo: number | null
  /** Minimum rating (0–10), inclusive. */
  minRating: number | null
}

/** Filters that restrict nothing. */
export const NO_FILTERS: Readonly<MovieFilters> = Object.freeze({
  genres: [],
  yearFrom: null,
  yearTo: null,
  minRating: null,
})

/** Number of active filter groups (genres, year range, rating), e.g. for a badge. */
export function countActiveFilters(filters: MovieFilters): number {
  return (
    (filters.genres.length > 0 ? 1 : 0) +
    (filters.yearFrom !== null || filters.yearTo !== null ? 1 : 0) +
    (filters.minRating !== null ? 1 : 0)
  )
}

/** Parameters of a movie search: title text, 1-based page and optional filters. */
export interface MovieSearchParams extends Partial<MovieFilters> {
  query: string
  page?: number
}
