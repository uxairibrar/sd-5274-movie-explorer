import { describe, expect, it } from 'vitest'

import router from '..'

describe('router', () => {
  it.each([
    ['/', 'home'],
    ['/movie/inception-2010', 'movie-details'],
    ['/favorites', 'favorites'],
    ['/does/not/exist', 'not-found'],
    ['/movies', 'not-found'],
  ])('resolves %s to the %s route', (path, name) => {
    expect(router.resolve(path).name).toBe(name)
  })

  it('passes the movie ID from the URL as a route param', () => {
    expect(router.resolve('/movie/inception-2010').params).toEqual({ id: 'inception-2010' })
  })

  it('resolves any movie ID without a guard; unknown IDs are handled by the view', () => {
    expect(router.resolve('/movie/does-not-exist').name).toBe('movie-details')
  })

  it('lazy-loads every view', () => {
    for (const route of router.getRoutes()) {
      // A lazy route stores a loader function, not the component object itself.
      expect(typeof route.components?.default).toBe('function')
    }
  })
})
