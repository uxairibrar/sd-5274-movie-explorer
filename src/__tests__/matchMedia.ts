import { vi } from 'vitest'

/** A controllable stand-in for the browser's `MediaQueryList` (jsdom has no `matchMedia`). */
class FakeMediaQueryList extends EventTarget implements MediaQueryList {
  onchange: MediaQueryList['onchange'] = null

  constructor(
    readonly media: string,
    private readonly state: { matches: boolean },
  ) {
    super()
  }

  get matches(): boolean {
    return this.state.matches
  }

  // Deprecated API, kept only to satisfy the interface.
  addListener(): void {}
  removeListener(): void {}
}

/**
 * Replaces `window.matchMedia` with a fake whose result the test controls. Undo with
 * `vi.unstubAllGlobals()`.
 * @returns `setMatches` to simulate the screen crossing the media query.
 */
export function mockMatchMedia(initialMatches: boolean) {
  const state = { matches: initialMatches }
  const lists: FakeMediaQueryList[] = []

  vi.stubGlobal(
    'matchMedia',
    vi.fn<(query: string) => MediaQueryList>((query) => {
      const list = new FakeMediaQueryList(query, state)
      lists.push(list)
      return list
    }),
  )

  return {
    setMatches(next: boolean): void {
      state.matches = next
      for (const list of lists) list.dispatchEvent(new Event('change'))
    },
  }
}
