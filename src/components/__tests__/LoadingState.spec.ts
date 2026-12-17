import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'

import LoadingState from '../LoadingState.vue'

describe('LoadingState', () => {
  it('shows a default text in a polite live region', () => {
    const wrapper = mount(LoadingState)

    const status = wrapper.find('[role="status"]')
    expect(status.attributes('aria-live')).toBe('polite')
    expect(status.text()).toContain('Loading…')
  })

  it('shows a custom label', () => {
    const wrapper = mount(LoadingState, { props: { label: 'Loading movies…' } })

    expect(wrapper.text()).toContain('Loading movies…')
  })

  it('renders the onyx loading indicator', () => {
    const wrapper = mount(LoadingState)

    expect(wrapper.find('.onyx-loading-circle, .onyx-loading-dots').exists()).toBe(true)
  })
})
