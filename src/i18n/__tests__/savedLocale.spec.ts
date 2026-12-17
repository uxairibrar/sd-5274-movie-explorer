import { afterEach, describe, expect, it, vi } from 'vitest'

import { createAppI18n, loadSavedLocale, LOCALE_STORAGE_KEY, saveLocale } from '..'

describe('saved locale', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('has no saved locale at first', () => {
    expect(loadSavedLocale()).toBeNull()
  })

  it('restores a saved locale', () => {
    saveLocale('de-DE')

    expect(localStorage.getItem(LOCALE_STORAGE_KEY)).toBe('de-DE')
    expect(loadSavedLocale()).toBe('de-DE')
  })

  it('ignores a saved value that is not a supported locale', () => {
    localStorage.setItem(LOCALE_STORAGE_KEY, 'fr-FR')

    expect(loadSavedLocale()).toBeNull()
  })

  it('returns null when storage cannot be read', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new DOMException('Blocked', 'SecurityError')
    })

    expect(loadSavedLocale()).toBeNull()
  })

  it('does not throw when the choice cannot be saved', () => {
    vi.spyOn(console, 'warn').mockImplementation(() => {})
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new DOMException('Full', 'QuotaExceededError')
    })

    expect(() => saveLocale('de-DE')).not.toThrow()
    expect(console.warn).toHaveBeenCalled()
  })

  it('starts the app in the saved language, before the browser language', () => {
    vi.spyOn(navigator, 'languages', 'get').mockReturnValue(['en-US'])
    saveLocale('de-DE')

    expect(createAppI18n().global.locale.value).toBe('de-DE')
  })

  it('uses the browser language when nothing is saved', () => {
    vi.spyOn(navigator, 'languages', 'get').mockReturnValue(['de-AT'])

    expect(createAppI18n().global.locale.value).toBe('de-DE')
  })
})
