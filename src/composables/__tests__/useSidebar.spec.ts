import { afterEach, describe, expect, it, vi } from 'vitest'
import { defineComponent, h, nextTick } from 'vue'
import { mount } from '@vue/test-utils'

import { mockMatchMedia } from '@/__tests__/matchMedia'
import { provideSidebar, SIDEBAR_DRAWER_MAX_WIDTH, useSidebar } from '../useSidebar'
import type { SidebarContext } from '../useSidebar'

/** Provides the sidebar state in a parent and reads it back in a child, like the app does. */
function setup() {
  let provided: SidebarContext | undefined
  let injected: SidebarContext | null = null
  const Child = defineComponent({
    setup() {
      injected = useSidebar()
      return () => null
    },
  })
  const wrapper = mount(
    defineComponent({
      setup() {
        provided = provideSidebar()
        return () => h(Child)
      },
    }),
  )
  if (!provided) throw new Error('not provided')
  return { sidebar: provided, injected, wrapper }
}

describe('useSidebar', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('is null outside the app layout', () => {
    let result: SidebarContext | null | undefined
    mount(
      defineComponent({
        setup() {
          result = useSidebar()
          return () => null
        },
      }),
    )

    expect(result).toBeNull()
  })

  it('shares one state with descendants', () => {
    const { sidebar, injected } = setup()

    expect(injected).toBe(sidebar)
  })

  it('queries widths below the md breakpoint', () => {
    mockMatchMedia(false)
    setup()

    expect(window.matchMedia).toHaveBeenCalledWith(`(max-width: ${SIDEBAR_DRAWER_MAX_WIDTH}px)`)
  })

  it('treats the screen as wide where matchMedia is unavailable', () => {
    const { sidebar } = setup()

    expect(sidebar.isNarrow.value).toBe(false)
  })

  it('never opens the drawer on wide screens', () => {
    mockMatchMedia(false)
    const { sidebar } = setup()

    sidebar.toggle()

    expect(sidebar.open.value).toBe(false)
  })

  it('opens, toggles and closes the drawer on narrow screens', () => {
    mockMatchMedia(true)
    const { sidebar } = setup()
    expect(sidebar.isNarrow.value).toBe(true)

    sidebar.toggle()
    expect(sidebar.open.value).toBe(true)
    sidebar.toggle()
    expect(sidebar.open.value).toBe(false)

    sidebar.toggle()
    sidebar.close()
    expect(sidebar.open.value).toBe(false)
  })

  it('closes the drawer when the screen becomes wide', async () => {
    const media = mockMatchMedia(true)
    const { sidebar } = setup()
    sidebar.toggle()

    media.setMatches(false)
    await nextTick()

    expect(sidebar.isNarrow.value).toBe(false)
    expect(sidebar.open.value).toBe(false)
  })

  it('stops listening to the media query when unmounted', () => {
    mockMatchMedia(true)
    const removeEventListener = vi.spyOn(EventTarget.prototype, 'removeEventListener')
    const { wrapper } = setup()

    wrapper.unmount()

    expect(removeEventListener).toHaveBeenCalledWith('change', expect.any(Function))
    removeEventListener.mockRestore()
  })
})
