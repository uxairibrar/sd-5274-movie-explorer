import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { effectScope, nextTick, ref } from 'vue'

import { DEFAULT_DEBOUNCE_MS, useDebounce } from '../useDebounce'

describe('useDebounce', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('starts with the current value', () => {
    const source = ref('inception')
    const debounced = useDebounce(source)

    expect(debounced.value).toBe('inception')
  })

  it('updates only after the source stops changing for the delay', async () => {
    const source = ref('')
    const debounced = useDebounce(source)

    source.value = 'matrix'
    await nextTick()
    vi.advanceTimersByTime(DEFAULT_DEBOUNCE_MS - 1)
    expect(debounced.value).toBe('')

    vi.advanceTimersByTime(1)
    expect(debounced.value).toBe('matrix')
  })

  it('restarts the wait on every change and keeps only the last value', async () => {
    const source = ref('')
    const debounced = useDebounce(source)

    for (const value of ['m', 'ma', 'mat']) {
      source.value = value
      await nextTick()
      vi.advanceTimersByTime(DEFAULT_DEBOUNCE_MS - 100)
    }
    expect(debounced.value).toBe('')

    vi.advanceTimersByTime(100)
    expect(debounced.value).toBe('mat')
  })

  it('uses a custom delay', async () => {
    const source = ref(0)
    const debounced = useDebounce(source, 50)

    source.value = 1
    await nextTick()
    vi.advanceTimersByTime(50)

    expect(debounced.value).toBe(1)
  })

  it('drops a pending update when the scope is disposed', async () => {
    const scope = effectScope()
    const source = ref('')
    const debounced = scope.run(() => useDebounce(source))!

    source.value = 'too late'
    await nextTick()
    scope.stop()
    vi.advanceTimersByTime(DEFAULT_DEBOUNCE_MS)

    expect(debounced.value).toBe('')
  })
})
