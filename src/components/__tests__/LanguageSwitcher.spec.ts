import { describe, expect, it } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import type { VueWrapper } from '@vue/test-utils'

import { LOCALE_STORAGE_KEY } from '@/i18n'
import router from '@/router'
import App from '@/App.vue'
import LanguageSwitcher from '../LanguageSwitcher.vue'

function toggle(wrapper: VueWrapper) {
  return wrapper.find('button.language-switcher__button')
}

function options(wrapper: VueWrapper) {
  return wrapper.findAll('.language-switcher__option')
}

/** Opens the dropdown and clicks the language with the given name. */
async function choose(wrapper: VueWrapper, name: string) {
  await toggle(wrapper).trigger('click')
  const option = options(wrapper).find((item) => item.text() === name)
  if (!option) throw new Error(`No option "${name}"`)
  await option.find('button').trigger('click')
  await flushPromises()
}

describe('LanguageSwitcher', () => {
  it('shows the current language on the button', () => {
    const button = toggle(mount(LanguageSwitcher))

    expect(button.text()).toBe('English')
    expect(button.attributes('lang')).toBe('en')
    expect(button.attributes('aria-label')).toBe('Language: English')
    expect(button.attributes('aria-expanded')).toBe('false')
  })

  it('opens a menu listing every language in its own name, the current one marked', async () => {
    const wrapper = mount(LanguageSwitcher, { attachTo: document.body })

    await toggle(wrapper).trigger('click')

    expect(toggle(wrapper).attributes('aria-expanded')).toBe('true')
    expect(options(wrapper).map((item) => item.text())).toEqual(['English', 'Deutsch'])
    expect(options(wrapper).map((item) => item.find('button').attributes('lang'))).toEqual([
      'en',
      'de',
    ])
    // Only the current language has the check mark.
    expect(options(wrapper).map((item) => item.find('svg').exists())).toEqual([true, false])
    wrapper.unmount()
  })

  it('switches the language, closes the menu and remembers the choice', async () => {
    const wrapper = mount(LanguageSwitcher, { attachTo: document.body })

    await choose(wrapper, 'Deutsch')

    expect(toggle(wrapper).text()).toBe('Deutsch')
    expect(toggle(wrapper).attributes('aria-label')).toBe('Sprache: Deutsch')
    expect(toggle(wrapper).attributes('aria-expanded')).toBe('false')
    expect(localStorage.getItem(LOCALE_STORAGE_KEY)).toBe('de-DE')

    await choose(wrapper, 'English')
    expect(localStorage.getItem(LOCALE_STORAGE_KEY)).toBe('en-US')
    wrapper.unmount()
  })

  it('does not save anything when the current language is chosen again', async () => {
    const wrapper = mount(LanguageSwitcher, { attachTo: document.body })

    await choose(wrapper, 'English')

    expect(localStorage.getItem(LOCALE_STORAGE_KEY)).toBeNull()
    wrapper.unmount()
  })

  it('sits in the header and translates the whole app, sidebar included', async () => {
    await router.push('/')
    await router.isReady()
    const wrapper = mount(App, { global: { plugins: [router] }, attachTo: document.body })
    await flushPromises()
    expect(wrapper.find('header .language-switcher').exists()).toBe(true)
    expect(wrapper.find('aside nav').text()).toContain('Favorites')

    await choose(wrapper, 'Deutsch')

    expect(wrapper.find('aside nav').text()).toContain('Startseite')
    expect(wrapper.find('aside nav').text()).toContain('Favoriten')
    expect(wrapper.find('.page-title-bar h1').text()).toBe('Filme')
    wrapper.unmount()
  })
})
