/**
 * English UI messages. This file is the source of truth for the message schema:
 * every other locale must provide the same keys.
 */
export default {
  app: {
    title: 'Movie Explorer',
  },
  nav: {
    search: 'Search',
    favorites: 'Favorites',
  },
  home: {
    intro: 'Search for movies, view their details and keep a list of favorites.',
  },
  details: {
    title: 'Movie details',
    placeholder: 'Details for "{id}" are coming soon.',
  },
  favorites: {
    title: 'Favorites',
    placeholder: 'Your favorite movies will appear here.',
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
