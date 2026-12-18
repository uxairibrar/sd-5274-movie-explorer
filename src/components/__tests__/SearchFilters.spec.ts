import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'

import { setLocale } from '@/__tests__/setLocale'
import { NO_FILTERS } from '@/types/movie'
import type { MovieFilters } from '@/types/movie'
import SearchFilters from '../SearchFilters.vue'

const GENRES = ['Action', 'Drama', 'Horror']

/** Mounts the panel with a working `v-model`, like a parent component would. */
function mountFilters(filters: MovieFilters = { ...NO_FILTERS, genres: [] }) {
  const wrapper = mount(SearchFilters, {
    props: {
      genres: GENRES,
      modelValue: filters,
      'onUpdate:modelValue': (value: MovieFilters) => void wrapper.setProps({ modelValue: value }),
    },
  })
  return wrapper
}

/** Emitted filter values, latest last. */
function emitted(wrapper: ReturnType<typeof mountFilters>): MovieFilters[] {
  return (wrapper.emitted('update:modelValue') ?? []).map(([value]) => value as MovieFilters)
}

/** Opens the collapsible panel so its controls render. */
async function open(wrapper: ReturnType<typeof mountFilters>) {
  if (!wrapper.find('input[type="checkbox"]').exists()) {
    await wrapper.find('summary, button').trigger('click')
  }
}

describe('SearchFilters', () => {
  it('starts open, with or without filters set, and can be collapsed', async () => {
    expect(
      mountFilters({ ...NO_FILTERS, genres: ['Drama'] })
        .find('details')
        .attributes('open'),
    ).toBeDefined()

    const wrapper = mountFilters()
    expect(wrapper.find('details').attributes('open')).toBeDefined()
    await wrapper.find('summary').trigger('click')
    expect(wrapper.find('details').attributes('open')).toBeUndefined()
  })

  it('shows the number of active filters in the header', () => {
    const wrapper = mountFilters({ genres: ['Drama'], yearFrom: 1990, yearTo: null, minRating: 8 })

    expect(wrapper.text()).toContain('Filters')
    expect(wrapper.text()).toContain('(3 active)')
  })

  it('offers a labelled checkbox for every genre', async () => {
    const wrapper = mountFilters()
    await open(wrapper)

    expect(wrapper.text()).toContain('Genres')
    for (const genre of GENRES) {
      expect(wrapper.find(`input[type="checkbox"][value="${genre}"]`).exists()).toBe(true)
    }
  })

  it('translates and sorts the genre labels in German, keeping the English values', async () => {
    await setLocale('de-DE')
    const wrapper = mount(SearchFilters, {
      props: { genres: ['Comedy', 'Adventure', 'War'], modelValue: { ...NO_FILTERS, genres: [] } },
    })
    await open(wrapper)

    const text = wrapper.text()
    const positions = ['Abenteuer', 'Komödie', 'Kriegsfilm'].map((label) => text.indexOf(label))
    expect(positions.every((position) => position >= 0)).toBe(true)
    expect(positions).toEqual([...positions].sort((a, b) => a - b))
    const values = wrapper.findAll('input[type="checkbox"]').map((box) => box.attributes('value'))
    expect(values).toEqual(['Adventure', 'Comedy', 'War'])
  })

  it('emits the selected genres', async () => {
    const wrapper = mountFilters()
    await open(wrapper)

    await wrapper.find('input[type="checkbox"][value="Horror"]').setValue(true)

    expect(emitted(wrapper).at(-1)).toEqual({ ...NO_FILTERS, genres: ['Horror'] })
  })

  it('has labelled year fields and a labelled rating choice', async () => {
    const wrapper = mountFilters()
    await open(wrapper)

    expect(wrapper.text()).toContain('Released from (year)')
    expect(wrapper.text()).toContain('Released until (year)')
    expect(wrapper.findAll('legend').map((legend) => legend.text())).toContain('Minimum rating')
    for (const label of ['Any', '8+', '8.5+', '9+']) expect(wrapper.text()).toContain(label)
  })

  it('emits the chosen minimum rating, and null for "Any"', async () => {
    const wrapper = mountFilters()
    await open(wrapper)

    await wrapper.find('input[type="radio"][value="8.5"]').setValue(true)
    expect(emitted(wrapper).at(-1)?.minRating).toBe(8.5)

    await wrapper.find('input[type="radio"][value="0"]').setValue(true)
    expect(emitted(wrapper).at(-1)?.minRating).toBeNull()
  })

  it('clears every filter, and disables Clear when nothing is set', async () => {
    const wrapper = mountFilters({ genres: ['Drama'], yearFrom: 1990, yearTo: 2000, minRating: 9 })
    const clear = () => wrapper.findAll('button').find((b) => b.text().includes('Clear filters'))!

    await clear().trigger('click')

    expect(emitted(wrapper).at(-1)).toEqual(NO_FILTERS)
    expect(clear().attributes('disabled')).toBeDefined()
  })
})
