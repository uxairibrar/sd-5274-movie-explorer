import axios from 'axios'

/** The kinds of failure the UI distinguishes. Each has a user-friendly message under `errors.<kind>`. */
export type AppErrorKind = 'network' | 'notFound' | 'server'

/** Every error kind, e.g. to check that each one has a translated message. */
export const APP_ERROR_KINDS: readonly AppErrorKind[] = ['network', 'notFound', 'server']

/**
 * The only error type the API layer throws. The UI shows the translated `messageKey`,
 * never the raw error; the original error is kept as `cause` for debugging.
 */
export class AppError extends Error {
  readonly kind: AppErrorKind

  constructor(kind: AppErrorKind, options?: { cause?: unknown }) {
    super(`Request failed: ${kind}`, options)
    this.name = 'AppError'
    this.kind = kind
  }

  /** i18n key of the user-facing message, e.g. `errors.notFound`. */
  get messageKey(): `errors.${AppErrorKind}` {
    return `errors.${this.kind}`
  }
}

/**
 * Maps any error from a request to an `AppError`:
 * 404 → `notFound`, any other HTTP error status → `server`,
 * no response (offline, timeout) → `network`, anything else → `server`.
 */
export function toAppError(error: unknown): AppError {
  if (error instanceof AppError) return error

  if (axios.isAxiosError(error)) {
    if (!error.response) return new AppError('network', { cause: error })
    if (error.response.status === 404) return new AppError('notFound', { cause: error })
    return new AppError('server', { cause: error })
  }

  return new AppError('server', { cause: error })
}

/**
 * Whether a request was cancelled through its `AbortSignal`. Cancellations are not failures,
 * so the API functions rethrow them unchanged instead of mapping them to an `AppError`.
 */
export function isCancelledRequest(error: unknown): boolean {
  return axios.isCancel(error)
}
