import { createI18n } from 'vue-i18n'

import enUS from './locales/en-US'
import deDE from './locales/de-DE'

/** UI messages shape, derived from the English source locale. */
export type MessageSchema = typeof enUS

/** Locales the app supports. The codes match sit-onyx's locales so both share one locale. */
export const SUPPORTED_LOCALES = ['en-US', 'de-DE'] as const
export type AppLocale = (typeof SUPPORTED_LOCALES)[number]

export const DEFAULT_LOCALE: AppLocale = 'en-US'

/**
 * Picks the first supported locale from the user's preferred languages,
 * matching on the language part (e.g. `de-AT` → `de-DE`). Falls back to English.
 */
export function detectLocale(languages: readonly string[] = navigator.languages): AppLocale {
  for (const language of languages) {
    const match = SUPPORTED_LOCALES.find(
      (locale) => locale.split('-')[0] === language.toLowerCase().split('-')[0],
    )
    if (match) return match
  }
  return DEFAULT_LOCALE
}

/** localStorage key for the language the user chose with the switcher. */
export const LOCALE_STORAGE_KEY = 'movie-explorer:locale'

function isSupportedLocale(value: unknown): value is AppLocale {
  return typeof value === 'string' && (SUPPORTED_LOCALES as readonly string[]).includes(value)
}

/**
 * The language the user chose earlier, or `null` if none was saved, the saved value is not a
 * supported locale, or storage can't be read. Never throws.
 */
export function loadSavedLocale(): AppLocale | null {
  try {
    const saved = window.localStorage.getItem(LOCALE_STORAGE_KEY)
    return isSupportedLocale(saved) ? saved : null
  } catch {
    return null
  }
}

/** Remembers the chosen language for the next visit. Never throws; a failure only logs a warning. */
export function saveLocale(locale: AppLocale): void {
  try {
    window.localStorage.setItem(LOCALE_STORAGE_KEY, locale)
  } catch (error) {
    console.warn('The language choice could not be saved; it applies to this visit only.', error)
  }
}

/**
 * Creates the app's vue-i18n instance (Composition API mode). Without an explicit locale it
 * uses the saved choice, otherwise the browser's preferred language.
 */
export function createAppI18n(locale: AppLocale = loadSavedLocale() ?? detectLocale()) {
  return createI18n<[MessageSchema], AppLocale, false>({
    legacy: false,
    locale,
    fallbackLocale: DEFAULT_LOCALE,
    messages: {
      'en-US': enUS,
      'de-DE': deDE,
    },
  })
}

declare module 'vue-i18n' {
  // Gives editor autocomplete for `t()` keys from the English messages.
  // Note: `t()` still accepts any string, so unknown keys are not a type error.
  // eslint-disable-next-line @typescript-eslint/no-empty-object-type
  export interface DefineLocaleMessage extends MessageSchema {}
}
