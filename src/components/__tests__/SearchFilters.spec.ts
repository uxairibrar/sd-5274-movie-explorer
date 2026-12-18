import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'

import { setLocale } from '@/__tests__/setLocale'
import { NO_FILTERS } from '@/types/movie'
import type { MovieFilters } from '@/types/movie'
import SearchFilters from '../SearchFilters.vue'

const GENRES = ['Action', 'Drama', 'Horror']

/** Mounts the panel with a working `v-model`, like a parent component would. */
function mountFilters(
  filters: MovieFilters = { ...NO_FILTERS, genres: [] },
  options: { attachTo?: HTMLElement } = {},
) {
  const wrapper = mount(SearchFilters, {
    ...options,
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

  it('shows the year range as placeholders without setting a year filter', async () => {
    const wrapper = mountFilters()
    await open(wrapper)
    const years = wrapper.findAll<HTMLInputElement>('input[type="number"], input[inputmode]')

    expect(years.map((input) => input.attributes('placeholder'))).toEqual([
      '1900',
      String(new Date().getFullYear()),
    ])
    expect(years.every((input) => input.element.value === '')).toBe(true)
  })

  it('steps an empty year field from its placeholder, not from 1900', async () => {
    const thisYear = new Date().getFullYear()
    const wrapper = mountFilters()
    await open(wrapper)
    // −/+ of "from", then −/+ of "until".
    const [, fromPlus, untilMinus] = wrapper.findAll('.search-filters__years button')

    await untilMinus?.trigger('click')
    expect(emitted(wrapper).at(-1)?.yearTo).toBe(thisYear - 1)

    await fromPlus?.trigger('click')
    expect(emitted(wrapper).at(-1)?.yearFrom).toBe(1901)

    // Once a year is set, onyx steps from it as usual.
    await untilMinus?.trigger('click')
    expect(emitted(wrapper).at(-1)?.yearTo).toBe(thisYear - 2)
  })

  it('steps an empty year field from its placeholder with the arrow keys', async () => {
    const wrapper = mountFilters()
    await open(wrapper)
    const until = wrapper.findAll('.search-filters__years input').at(1)

    await until?.trigger('keydown', { key: 'ArrowDown' })

    expect(emitted(wrapper).at(-1)?.yearTo).toBe(new Date().getFullYear() - 1)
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

  it('clears every filter, then hides Clear and moves focus to the panel header', async () => {
    // Attached to the document, so focus can move.
    const wrapper = mountFilters(
      { genres: ['Drama'], yearFrom: 1990, yearTo: 2000, minRating: 9 },
      { attachTo: document.body },
    )
    const clear = () => wrapper.findAll('button').find((b) => b.text().includes('Clear filters'))

    await clear()?.trigger('click')

    expect(emitted(wrapper).at(-1)).toEqual(NO_FILTERS)
    expect(clear()).toBeUndefined()
    expect(document.activeElement).toBe(wrapper.find('summary').element)
    wrapper.unmount()
  })

  it('shows Clear only when a filter is set', async () => {
    const hasClear = (filters?: MovieFilters) =>
      mountFilters(filters)
        .findAll('button')
        .some((b) => b.text().includes('Clear filters'))

    expect(hasClear()).toBe(false)
    expect(hasClear({ ...NO_FILTERS, genres: [], minRating: 8 })).toBe(true)
  })
})
