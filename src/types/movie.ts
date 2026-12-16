/** A movie as shown in search results and the favorites list. */
export interface MovieSummary {
  /** Readable slug, e.g. `inception-2010`. */
  id: string
  title: string
  /** ISO date, `YYYY-MM-DD`. */
  releaseDate: string
  /** Path to a local poster image, e.g. `/posters/inception-2010.svg`. */
  posterUrl: string
}

/** A movie with every field, as shown on the details page. */
export interface MovieDetails extends MovieSummary {
  plot: string
  director: string
  cast: string[]
  genres: string[]
  /** Rating from 0 to 10 with one decimal. */
  rating: number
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
