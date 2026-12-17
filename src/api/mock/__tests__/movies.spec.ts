import { describe, expect, it } from 'vitest'
import { isCreditedPerson } from '@/types/movie'
import { MOVIE_GENRES, movies } from '../movies'

const genres: readonly string[] = MOVIE_GENRES

describe('mock movie dataset', () => {
  it('contains between 30 and 50 movies', () => {
    expect(movies.length).toBeGreaterThanOrEqual(30)
    expect(movies.length).toBeLessThanOrEqual(50)
  })

  it('has unique IDs', () => {
    const ids = movies.map((movie) => movie.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it.each(movies)('$id has every field filled', (movie) => {
    expect(movie.id).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*-\d{4}$/)
    expect(movie.title.trim()).not.toBe('')
    expect(movie.plot.trim()).not.toBe('')
    expect(movie.director.trim()).not.toBe('')
    expect(movie.cast.length).toBeGreaterThan(0)
    expect(movie.genres.length).toBeGreaterThan(0)
    expect(movie.genres.every((genre) => genres.includes(genre))).toBe(true)
    expect(movie.rating).toBeGreaterThanOrEqual(0)
    expect(movie.rating).toBeLessThanOrEqual(10)
  })

  it.each(movies)('$id has a valid release date that matches the year in its ID', (movie) => {
    expect(movie.releaseDate).toMatch(/^\d{4}-\d{2}-\d{2}$/)
    expect(Number.isNaN(Date.parse(movie.releaseDate))).toBe(false)
    expect(movie.id.endsWith(`-${movie.releaseDate.slice(0, 4)}`)).toBe(true)
  })

  it.each(movies)('$id has a Wikimedia poster', (movie) => {
    expect(movie.posterUrl).toMatch(/^https:\/\/(upload|thumb)\.wikimedia\.org\//)
  })

  it.each(movies)('$id lists its directors and cast with optional photos', (movie) => {
    expect(movie.directors?.length).toBeGreaterThan(0)
    expect(movie.directors?.every(isCreditedPerson)).toBe(true)
    // Same people and order as the plain `cast` names.
    expect(movie.castMembers?.map((person) => person.name)).toEqual(movie.cast)
    expect(movie.castMembers?.every(isCreditedPerson)).toBe(true)
    const photos = [...(movie.directors ?? []), ...(movie.castMembers ?? [])]
      .map((person) => person.imageUrl)
      .filter((url) => url !== null)
    expect(photos.every((url) => url.startsWith('https://'))).toBe(true)
  })
})
