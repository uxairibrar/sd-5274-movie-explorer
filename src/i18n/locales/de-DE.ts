import type { MessageSchema } from '../index'

/** German UI messages. Typed against the English schema, so missing keys fail type-checking. */
const deDE: MessageSchema = {
  app: {
    title: 'Movie Explorer',
  },
  nav: {
    search: 'Suche',
    favorites: 'Favoriten',
  },
  home: {
    title: 'Filme suchen',
    intro: 'Suche nach Filmen, sieh dir Details an und speichere deine Favoriten.',
    idle: 'Gib einen Filmtitel ein, um die Suche zu starten.',
    noResults: 'Keine Filme gefunden für „{query}“',
    noResultsHint: 'Prüfe die Schreibweise oder versuche einen anderen Titel.',
    resultCount: '{count} Film gefunden | {count} Filme gefunden',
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
    title: 'Filmdetails',
    placeholder: 'Details zu „{id}“ folgen bald.',
  },
  favorites: {
    title: 'Favoriten',
    placeholder: 'Deine Lieblingsfilme erscheinen hier.',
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
