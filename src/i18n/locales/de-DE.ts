import type { MessageSchema } from '../index'

/** German UI messages. Typed against the English schema, so missing keys fail type-checking. */
const deDE: MessageSchema = {
  app: {
    title: 'Movie Explorer',
  },
  language: {
    label: 'Sprache',
    current: 'Sprache: {language}',
  },
  nav: {
    search: 'Suche',
    favorites: 'Favoriten',
    favoritesCount: ', {count} Film | , {count} Filme',
  },
  home: {
    title: 'Filme suchen',
    intro: 'Suche nach Filmen, sieh dir Details an und speichere deine Favoriten.',
    idle: 'Gib einen Filmtitel ein oder wähle Filter, um die Suche zu starten.',
    noResults: 'Keine Filme gefunden für „{query}“',
    noResultsHint: 'Prüfe die Schreibweise, versuche einen anderen Titel oder ändere die Filter.',
    noFilterResults: 'Keine Filme passen zu diesen Filtern',
    resultCount: '{count} Film gefunden | {count} Filme gefunden',
    resultRange: '{start}–{end} von {total} Filmen',
  },
  filters: {
    title: 'Filter',
    active: '{count} aktiv | {count} aktiv',
    genres: 'Genres',
    yearFrom: 'Erschienen ab (Jahr)',
    yearTo: 'Erschienen bis (Jahr)',
    minRating: 'Mindestbewertung',
    anyRating: 'Alle',
    ratingAtLeast: '{rating}+',
    clear: 'Filter zurücksetzen',
  },
  search: {
    label: 'Nach Titel suchen',
    placeholder: 'z. B. Inception',
    loading: 'Filme werden gesucht …',
  },
  movie: {
    posterAlt: 'Poster von {title}',
  },
  details: {
    backToSearch: 'Zurück zur Suche',
    backToResults: 'Zurück zu den Ergebnissen',
    loading: 'Film wird geladen …',
    genres: 'Genres',
    director: 'Regie',
    cast: 'Besetzung',
    notFoundTitle: 'Film nicht gefunden',
    notFoundHint:
      'Es gibt keinen Film mit dieser ID. Der Link ist möglicherweise falsch oder veraltet.',
  },
  favorites: {
    title: 'Favoriten',
    toggle: 'Favorit: {title}',
    count: '{count} Lieblingsfilm | {count} Lieblingsfilme',
    empty: 'Noch keine Favoriten',
    emptyHint: 'Tippe bei einem Film auf den Stern, um ihn hier zu speichern.',
    searchMovies: 'Filme suchen',
  },
  notFound: {
    title: 'Seite nicht gefunden',
    description: 'Die gesuchte Seite gibt es nicht.',
    backToSearch: 'Zurück zur Suche',
  },
  states: {
    loading: 'Wird geladen …',
    errorTitle: 'Etwas ist schiefgelaufen',
    retry: 'Erneut versuchen',
  },
  errors: {
    network: 'Keine Verbindung. Prüfe deine Internetverbindung und versuche es erneut.',
    notFound: 'Das Gesuchte wurde nicht gefunden.',
    server: 'Auf unserer Seite ist etwas schiefgelaufen. Bitte versuche es erneut.',
  },
}

export default deDE
