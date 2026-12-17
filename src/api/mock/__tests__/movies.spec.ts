import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { MOVIE_GENRES, movies } from '../movies'

// Vitest runs from the project root (see `root` in vitest.config.ts).
const publicDir = resolve(process.cwd(), 'public')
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

  it.each(movies)('$id has a local poster that exists', (movie) => {
    expect(movie.posterUrl).toBe(`/posters/${movie.id}.svg`)
    expect(existsSync(`${publicDir}${movie.posterUrl}`)).toBe(true)
  })

  it('has a fallback poster', () => {
    expect(existsSync(`${publicDir}/posters/fallback.svg`)).toBe(true)
  })
})
