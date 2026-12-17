import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'

import EmptyState from '../EmptyState.vue'

describe('EmptyState', () => {
  it('shows the message and the description', () => {
    const wrapper = mount(EmptyState, {
      props: { message: 'No movies found', description: 'Try a different title.' },
    })

    expect(wrapper.text()).toContain('No movies found')
    expect(wrapper.text()).toContain('Try a different title.')
  })

  it('renders the action slot', () => {
    const wrapper = mount(EmptyState, {
      props: { message: 'No favorites yet' },
      slots: { action: '<button type="button">Search movies</button>' },
    })

    expect(wrapper.find('button').text()).toBe('Search movies')
  })

  it('renders no action area without an action', () => {
    const wrapper = mount(EmptyState, { props: { message: 'No favorites yet' } })

    expect(wrapper.find('button').exists()).toBe(false)
  })
})
