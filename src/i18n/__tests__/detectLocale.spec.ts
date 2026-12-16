import { describe, it, expect } from 'vitest'

import { detectLocale } from '..'

describe('detectLocale', () => {
  it('returns an exact supported locale', () => {
    expect(detectLocale(['de-DE'])).toBe('de-DE')
  })

  it('matches on the language part', () => {
    expect(detectLocale(['de-AT'])).toBe('de-DE')
    expect(detectLocale(['en-GB'])).toBe('en-US')
  })

  it('uses the first supported language in preference order', () => {
    expect(detectLocale(['fr-FR', 'de-CH', 'en-US'])).toBe('de-DE')
  })

  it('falls back to English when nothing is supported', () => {
    expect(detectLocale(['fr-FR', 'ja'])).toBe('en-US')
    expect(detectLocale([])).toBe('en-US')
  })
})
