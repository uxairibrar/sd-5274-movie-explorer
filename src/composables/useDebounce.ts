import { getCurrentScope, onScopeDispose, readonly, ref, watch } from 'vue'
import type { Ref } from 'vue'

/** Default debounce delay for user input such as the search box. */
export const DEFAULT_DEBOUNCE_MS = 400

/**
 * Returns a read-only copy of `source` that only updates once `source` has stopped
 * changing for `delay` milliseconds. Each new change restarts the wait.
 * A pending update is cancelled when the calling component or effect scope is disposed.
 */
export function useDebounce<T>(source: Readonly<Ref<T>>, delay = DEFAULT_DEBOUNCE_MS) {
  const debounced = ref(source.value) as Ref<T>
  let timer: ReturnType<typeof setTimeout> | undefined

  watch(source, (value) => {
    clearTimeout(timer)
    timer = setTimeout(() => {
      debounced.value = value
    }, delay)
  })

  if (getCurrentScope()) onScopeDispose(() => clearTimeout(timer))

  return readonly(debounced)
}
