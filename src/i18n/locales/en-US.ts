/**
 * English UI messages. This file is the source of truth for the message schema:
 * every other locale must provide the same keys.
 */
export default {
  app: {
    title: 'Movie Explorer',
  },
  language: {
    label: 'Language',
    current: 'Language: {language}',
  },
  sidebar: {
    label: 'Menu',
    navigation: 'Main navigation',
    open: 'Open menu',
  },
  nav: {
    home: 'Home',
    favorites: 'Favorites',
    favoritesCount: ', {count} movie | , {count} movies',
  },
  home: {
    title: 'Movies',
    intro: 'Browse the collection, search by title and narrow it down with filters.',
    noResults: 'No movies found for "{query}"',
    noResultsHint: 'Check the spelling, try a different title or change the filters.',
    noFilterResults: 'No movies match these filters',
    resultCount: '{count} movie found | {count} movies found',
    resultRange: 'Showing {start}–{end} of {total} movies',
  },
  filters: {
    title: 'Filters',
    active: '{count} active | {count} active',
    genres: 'Genres',
    yearFrom: 'Released from (year)',
    yearTo: 'Released until (year)',
    minRating: 'Minimum rating',
    anyRating: 'Any',
    ratingAtLeast: '{rating}+',
    clear: 'Clear filters',
  },
  search: {
    label: 'Search by title',
    placeholder: 'e.g. Inception',
    loading: 'Searching movies…',
  },
  movie: {
    posterAlt: 'Poster of {title}',
  },
  details: {
    title: 'Movie details',
    intro: 'Plot, director and cast of the movie. Use the star to add it to your favorites.',
    backToSearch: 'Back to search',
    backToResults: 'Back to results',
    loading: 'Loading movie…',
    genres: 'Genres',
    rating: 'Rating',
    ratingValue: '{rating} / 10',
    director: 'Director',
    cast: 'Cast',
    notFoundTitle: 'Movie not found',
    notFoundHint: 'There is no movie with this ID. The link may be wrong or out of date.',
  },
  favorites: {
    title: 'Favorites',
    intro: 'The movies you saved, kept in this browser. Select one to see its details.',
    toggle: 'Favorite: {title}',
    count: '{count} favorite movie | {count} favorite movies',
    empty: 'No favorites yet',
    emptyHint: 'Tap the star on any movie to keep it here.',
    searchMovies: 'Search movies',
  },
  notFound: {
    title: 'Page not found',
    description: "The page you're looking for doesn't exist.",
    backToSearch: 'Back to search',
  },
  states: {
    loading: 'Loading…',
    errorTitle: 'Something went wrong',
    retry: 'Try again',
  },
  errors: {
    network: 'Could not connect. Check your internet connection and try again.',
    notFound: "We couldn't find what you were looking for.",
    server: 'Something went wrong on our side. Please try again.',
  },
}
