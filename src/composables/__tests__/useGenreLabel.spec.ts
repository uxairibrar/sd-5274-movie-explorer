import { describe, expect, it } from 'vitest'
import { defineComponent } from 'vue'
import { mount } from '@vue/test-utils'

import { setLocale } from '@/__tests__/setLocale'
import { useGenreLabel } from '../useGenreLabel'

/** Runs the composable inside a component, where vue-i18n is available. */
function setup(): (genre: string) => string {
  let label: (genre: string) => string = (genre) => genre
  mount(
    defineComponent({
      setup() {
        label = useGenreLabel()
        return () => null
      },
    }),
  )
  return (genre) => label(genre)
}

describe('useGenreLabel', () => {
  it('shows genres in English by default', () => {
    const label = setup()

    expect(label('Comedy')).toBe('Comedy')
    expect(label('Science Fiction')).toBe('Science Fiction')
  })

  it('translates genres, including multi-word ones, into German', async () => {
    const label = setup()

    await setLocale('de-DE')

    expect(label('Comedy')).toBe('Komödie')
    expect(label('Science Fiction')).toBe('Science-Fiction')
    expect(label('War')).toBe('Kriegsfilm')
  })

  it('shows an unknown genre as it is', () => {
    const label = setup()

    expect(label('Western')).toBe('Western')
  })
})
