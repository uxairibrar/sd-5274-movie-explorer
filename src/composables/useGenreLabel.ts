import { useI18n } from 'vue-i18n'

/** Turns a genre from the API ("Science Fiction") into its locale key ("sciencefiction"). */
function genreKey(genre: string): string {
  return `genres.${genre.toLowerCase().replace(/[^a-z]/g, '')}`
}

/**
 * Translates genre names for display. The API, the URL and the filters keep the English
 * values; only the label changes. A genre without a translation is shown as it is.
 */
export function useGenreLabel(): (genre: string) => string {
  const { t, te } = useI18n()
  return (genre) => {
    const key = genreKey(genre)
    return te(key) ? t(key) : genre
  }
}
