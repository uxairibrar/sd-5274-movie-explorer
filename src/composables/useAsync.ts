import { getCurrentScope, onScopeDispose, ref, shallowRef } from 'vue'
import type { Ref, ShallowRef } from 'vue'

import { AppError, isCancelledRequest, toAppError } from '@/api/errors'

/** An async function wrapped by `useAsync`. It receives an `AbortSignal` first, then its own arguments. */
export type AsyncFn<T, A extends unknown[]> = (signal: AbortSignal, ...args: A) => Promise<T>

export interface UseAsyncReturn<T, A extends unknown[]> {
  /** Result of the latest successful request; kept while a new request loads or fails. */
  data: Readonly<ShallowRef<T | null>>
  /** Whether the latest request is still running. */
  loading: Readonly<Ref<boolean>>
  /** Failure of the latest request as a user-presentable `AppError`; cleared when a new request starts. */
  error: Readonly<ShallowRef<AppError | null>>
  /** Starts a request, cancelling any request still running. */
  execute: (...args: A) => Promise<void>
  /** Repeats the last request with the same arguments. Does nothing before the first `execute`. */
  retry: () => Promise<void>
  /** Cancels any running request and returns to the initial, idle state. */
  reset: () => void
}

/**
 * Wraps an async function with `{ data, loading, error, execute, retry }` state.
 *
 * - Only the latest request may update state, so a slow, outdated response can never overwrite
 *   a newer one. This request counter is what makes the state correct.
 * - Starting a new request aborts the previous one through its `AbortSignal`. This is an
 *   optimisation (no wasted work); cancellations are never reported as errors.
 * - When the calling component or effect scope is disposed, the running request is aborted
 *   and no further state updates happen.
 *
 * No caching and no global state: each call creates its own independent state.
 */
export function useAsync<T, A extends unknown[] = []>(fn: AsyncFn<T, A>): UseAsyncReturn<T, A> {
  const data = shallowRef<T | null>(null)
  const loading = ref(false)
  const error = shallowRef<AppError | null>(null)

  let latestRequestId = 0
  let controller: AbortController | undefined
  let lastArgs: A | undefined
  let disposed = false

  async function execute(...args: A): Promise<void> {
    if (disposed) return

    controller?.abort()
    const currentController = new AbortController()
    controller = currentController
    const requestId = ++latestRequestId
    const isLatest = () => requestId === latestRequestId && !disposed

    lastArgs = args
    loading.value = true
    error.value = null

    try {
      const result = await fn(currentController.signal, ...args)
      if (isLatest()) data.value = result
    } catch (caught) {
      if (isLatest() && !isCancelledRequest(caught)) error.value = toAppError(caught)
    } finally {
      if (isLatest()) loading.value = false
    }
  }

  function retry(): Promise<void> {
    return lastArgs ? execute(...lastArgs) : Promise.resolve()
  }

  function reset(): void {
    controller?.abort()
    controller = undefined
    // Invalidates any running request, so its response can no longer update state.
    latestRequestId++
    lastArgs = undefined
    data.value = null
    error.value = null
    loading.value = false
  }

  if (getCurrentScope()) {
    onScopeDispose(() => {
      disposed = true
      controller?.abort()
    })
  }

  return { data, loading, error, execute, retry, reset }
}
