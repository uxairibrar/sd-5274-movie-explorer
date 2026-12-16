/** Mock API settings. Plain constants on purpose: no environment variables (see issue #6). */

/** Vitest runs with `MODE === 'test'`; tests get instant responses. */
const isTest = import.meta.env.MODE === 'test'

/** Simulated network latency in milliseconds, picked at random within this range (REQ-022). */
export const MOCK_LATENCY_MS = isTest ? { min: 0, max: 0 } : { min: 300, max: 900 }

/** Results per search page. Large enough for every match on page 1 until pagination exists (D-004, #15). */
export const MOCK_PAGE_SIZE = 50

/** A search query or movie ID equal to this word returns a server error (REQ-023). */
export const MOCK_ERROR_TRIGGER = 'error'
