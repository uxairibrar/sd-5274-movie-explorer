import { CanceledError } from 'axios'
import { describe, expect, it, vi } from 'vitest'
import { effectScope } from 'vue'

import { AppError } from '@/api/errors'
import { useAsync } from '../useAsync'
import type { AsyncFn } from '../useAsync'

/** A promise that the test resolves or rejects by hand, to control the order of responses. */
function deferred<T>() {
  let resolve!: (value: T) => void
  let reject!: (reason: unknown) => void
  const promise = new Promise<T>((res, rej) => {
    resolve = res
    reject = rej
  })
  return { promise, resolve, reject }
}

/** Runs `useAsync` inside an effect scope, like a component would, so disposal can be tested. */
function setup<T, A extends unknown[]>(fn: AsyncFn<T, A>) {
  const scope = effectScope()
  const state = scope.run(() => useAsync(fn))!
  return { ...state, scope }
}

describe('useAsync', () => {
  it('starts idle', () => {
    const { data, loading, error } = setup(async () => 'unused')

    expect(data.value).toBeNull()
    expect(loading.value).toBe(false)
    expect(error.value).toBeNull()
  })

  it('sets loading while the request runs, then stores the result', async () => {
    const request = deferred<string>()
    const { data, loading, error, execute } = setup(() => request.promise)

    const done = execute()
    expect(loading.value).toBe(true)

    request.resolve('result')
    await done
    expect(data.value).toBe('result')
    expect(loading.value).toBe(false)
    expect(error.value).toBeNull()
  })

  it('passes an AbortSignal and the arguments to the wrapped function', async () => {
    const fn = vi.fn<AsyncFn<string, [string, number]>>(
      async (_signal, query, page) => `${query}:${page}`,
    )
    const { data, execute } = setup(fn)

    await execute('matrix', 2)

    expect(fn).toHaveBeenCalledWith(expect.any(AbortSignal), 'matrix', 2)
    expect(data.value).toBe('matrix:2')
  })

  it('stores an AppError when the request fails', async () => {
    const { error, loading, execute } = setup(async () => {
      throw new AppError('notFound')
    })

    await execute()

    expect(error.value).toBeInstanceOf(AppError)
    expect(error.value?.kind).toBe('notFound')
    expect(loading.value).toBe(false)
  })

  it('maps unexpected errors to a server AppError, never exposing the raw error', async () => {
    const { error, execute } = setup(async () => {
      throw new TypeError('boom')
    })

    await execute()

    expect(error.value?.kind).toBe('server')
  })

  it('keeps the last result when a later request fails', async () => {
    let fail = false
    const { data, error, execute } = setup(async () => {
      if (fail) throw new AppError('server')
      return 'first'
    })

    await execute()
    fail = true
    await execute()

    expect(data.value).toBe('first')
    expect(error.value?.kind).toBe('server')
  })

  it('clears the error when a new request starts', async () => {
    const second = deferred<string>()
    const fn = vi
      .fn<AsyncFn<string, []>>()
      .mockRejectedValueOnce(new AppError('server'))
      .mockReturnValueOnce(second.promise)
    const { error, execute } = setup(fn)

    await execute()
    expect(error.value).not.toBeNull()

    const done = execute()
    expect(error.value).toBeNull()
    second.resolve('ok')
    await done
  })

  it('retries with the arguments of the last request', async () => {
    const fn = vi
      .fn<AsyncFn<string, [string]>>(async (_signal, id) => id)
      .mockRejectedValueOnce(new AppError('network'))
    const { data, error, execute, retry } = setup(fn)

    await execute('inception-2010')
    expect(error.value?.kind).toBe('network')

    await retry()
    expect(fn).toHaveBeenCalledTimes(2)
    expect(fn).toHaveBeenLastCalledWith(expect.any(AbortSignal), 'inception-2010')
    expect(data.value).toBe('inception-2010')
    expect(error.value).toBeNull()
  })

  it('does nothing on retry before the first request', async () => {
    const fn = vi.fn<AsyncFn<string, []>>(async () => 'unused')
    const { retry } = setup(fn)

    await retry()

    expect(fn).not.toHaveBeenCalled()
  })

  it('ignores a slow outdated response that arrives after a newer one', async () => {
    const slow = deferred<string>()
    const fast = deferred<string>()
    const fn = vi
      .fn<AsyncFn<string, [string]>>()
      .mockReturnValueOnce(slow.promise)
      .mockReturnValueOnce(fast.promise)
    const { data, loading, execute } = setup(fn)

    const first = execute('ma')
    const second = execute('matrix')
    fast.resolve('matrix results')
    await second
    slow.resolve('ma results')
    await first

    expect(data.value).toBe('matrix results')
    expect(loading.value).toBe(false)
  })

  it('ignores a failure of an outdated request', async () => {
    const slow = deferred<string>()
    const fn = vi
      .fn<AsyncFn<string, []>>()
      .mockReturnValueOnce(slow.promise)
      .mockResolvedValueOnce('newer')
    const { data, error, execute } = setup(fn)

    const first = execute()
    await execute()
    slow.reject(new AppError('server'))
    await first

    expect(data.value).toBe('newer')
    expect(error.value).toBeNull()
  })

  it('aborts the previous request when a new one starts', async () => {
    const signals: AbortSignal[] = []
    const { execute } = setup(async (signal) => {
      signals.push(signal)
      return 'ok'
    })

    await execute()
    await execute()

    expect(signals[0]?.aborted).toBe(true)
    expect(signals[1]?.aborted).toBe(false)
  })

  it('does not report a cancelled request as an error', async () => {
    const { error, loading, execute } = setup(async () => {
      throw new CanceledError()
    })

    await execute()

    expect(error.value).toBeNull()
    expect(loading.value).toBe(false)
  })

  it('aborts the running request and stops updating state when the scope is disposed', async () => {
    const request = deferred<string>()
    let signal: AbortSignal | undefined
    const { data, loading, execute, scope } = setup((s) => {
      signal = s
      return request.promise
    })

    const done = execute()
    scope.stop()
    request.resolve('too late')
    await done

    expect(signal?.aborted).toBe(true)
    expect(data.value).toBeNull()
    // Frozen at its last value: nothing is updated after disposal, not even `loading`.
    expect(loading.value).toBe(true)
  })

  it('ignores execute calls after the scope is disposed', async () => {
    const fn = vi.fn<AsyncFn<string, []>>(async () => 'unused')
    const { execute, scope } = setup(fn)

    scope.stop()
    await execute()

    expect(fn).not.toHaveBeenCalled()
  })

  it('resets to the idle state and ignores the response of a request still running', async () => {
    const request = deferred<string>()
    let signal: AbortSignal | undefined
    const fn = vi
      .fn<AsyncFn<string, []>>()
      .mockResolvedValueOnce('first')
      .mockImplementationOnce((s) => {
        signal = s
        return request.promise
      })
    const { data, loading, error, execute, retry, reset } = setup(fn)

    await execute()
    const running = execute()
    reset()
    request.resolve('too late')
    await running

    expect(signal?.aborted).toBe(true)
    expect(data.value).toBeNull()
    expect(loading.value).toBe(false)
    expect(error.value).toBeNull()

    await retry()
    expect(fn).toHaveBeenCalledTimes(2)
  })

  it('works outside a component or effect scope', async () => {
    const { data, execute } = useAsync(async () => 'standalone')

    await execute()

    expect(data.value).toBe('standalone')
  })
})
