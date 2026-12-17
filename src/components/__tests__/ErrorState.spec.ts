import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'

import { AppError } from '@/api/errors'
import ErrorState from '../ErrorState.vue'

describe('ErrorState', () => {
  it('shows a user-friendly message for the error and is announced as an alert', () => {
    const wrapper = mount(ErrorState, { props: { error: new AppError('network') } })

    const alert = wrapper.find('[role="alert"]')
    expect(alert.exists()).toBe(true)
    expect(alert.text()).toContain('Something went wrong')
    expect(alert.text()).toContain(
      'Could not connect. Check your internet connection and try again.',
    )
  })

  it('never shows the raw error message', () => {
    const wrapper = mount(ErrorState, { props: { error: new AppError('server') } })

    expect(wrapper.text()).not.toContain('Request failed')
  })

  it('emits retry when the Retry button is clicked', async () => {
    const wrapper = mount(ErrorState, { props: { error: new AppError('server') } })

    const button = wrapper.findAll('button').find((b) => b.text().includes('Try again'))
    await button?.trigger('click')

    expect(button).toBeDefined()
    expect(wrapper.emitted('retry')).toHaveLength(1)
  })
})
