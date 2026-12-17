import { inject, onScopeDispose, provide, readonly, ref, shallowRef, watch } from 'vue'
import type { InjectionKey, Ref, ShallowRef } from 'vue'
import { ONYX_BREAKPOINTS } from 'sit-onyx'

/** Below this width (onyx's `md` breakpoint) the sidebar becomes a drawer. */
export const SIDEBAR_DRAWER_MAX_WIDTH = ONYX_BREAKPOINTS.md - 1

export interface SidebarContext {
  /** True on narrow screens, where the sidebar is a drawer opened from the header. */
  isNarrow: Readonly<Ref<boolean>>
  /** Whether the drawer is open. Always false on wide screens. */
  open: Readonly<Ref<boolean>>
  toggle: () => void
  close: () => void
  /**
   * The sidebar's search area while it is rendered, else `null`. A page teleports its search
   * field and filters here (see `HomeView`), so their state stays with the page.
   */
  searchTarget: ShallowRef<HTMLElement | null>
}

const SIDEBAR_KEY: InjectionKey<SidebarContext> = Symbol('sidebar')

/** Watches a media query; false where `matchMedia` is unavailable (e.g. jsdom in tests). */
function useMediaQuery(query: string): Readonly<Ref<boolean>> {
  const matches = ref(false)
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return readonly(matches)
  }
  const media = window.matchMedia(query)
  matches.value = media.matches
  const onChange = (): void => {
    matches.value = media.matches
  }
  media.addEventListener('change', onChange)
  onScopeDispose(() => media.removeEventListener('change', onChange))
  return readonly(matches)
}

/**
 * Creates the sidebar state and shares it with descendants (call once, in `App.vue`).
 * The drawer closes by itself when the screen becomes wide.
 */
export function provideSidebar(): SidebarContext {
  const isNarrow = useMediaQuery(`(max-width: ${SIDEBAR_DRAWER_MAX_WIDTH}px)`)
  const open = ref(false)

  watch(isNarrow, (narrow) => {
    if (!narrow) open.value = false
  })

  const context: SidebarContext = {
    isNarrow,
    open: readonly(open),
    toggle: () => {
      open.value = isNarrow.value && !open.value
    },
    close: () => {
      open.value = false
    },
    searchTarget: shallowRef(null),
  }
  provide(SIDEBAR_KEY, context)
  return context
}

/** The shared sidebar state, or `null` when rendered outside the app layout (e.g. in tests). */
export function useSidebar(): SidebarContext | null {
  return inject(SIDEBAR_KEY, null)
}
