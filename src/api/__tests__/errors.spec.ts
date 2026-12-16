import { AxiosError, AxiosHeaders, CanceledError } from 'axios'
import type { AxiosResponse, InternalAxiosRequestConfig } from 'axios'
import { describe, expect, it } from 'vitest'
import deDE from '@/i18n/locales/de-DE'
import enUS from '@/i18n/locales/en-US'
import { APP_ERROR_KINDS, AppError, isCancelledRequest, toAppError } from '../errors'

const config: InternalAxiosRequestConfig = { headers: new AxiosHeaders() }

function httpError(status: number): AxiosError {
  const response: AxiosResponse = {
    status,
    statusText: '',
    headers: {},
    config,
    data: null,
  }
  return new AxiosError(
    `Request failed with status code ${status}`,
    'ERR_BAD_RESPONSE',
    config,
    {},
    response,
  )
}

describe('toAppError', () => {
  it('maps a 404 response to notFound', () => {
    expect(toAppError(httpError(404)).kind).toBe('notFound')
  })

  it.each([400, 500, 503])('maps a %i response to server', (status) => {
    expect(toAppError(httpError(status)).kind).toBe('server')
  })

  it('maps a request without a response (offline) to network', () => {
    const offline = new AxiosError('Network Error', AxiosError.ERR_NETWORK, config, {})
    expect(toAppError(offline).kind).toBe('network')
  })

  it('maps a timeout to network', () => {
    const timeout = new AxiosError('timeout exceeded', AxiosError.ECONNABORTED, config, {})
    expect(toAppError(timeout).kind).toBe('network')
  })

  it('maps any other error to server and keeps it as cause', () => {
    const original = new TypeError('boom')
    const error = toAppError(original)
    expect(error.kind).toBe('server')
    expect(error.cause).toBe(original)
  })

  it('returns an existing AppError unchanged', () => {
    const error = new AppError('notFound')
    expect(toAppError(error)).toBe(error)
  })
})

describe('AppError', () => {
  it('points to a translated message for its kind', () => {
    expect(new AppError('network').messageKey).toBe('errors.network')
  })

  it.each(APP_ERROR_KINDS)('has an English and a German message for %s', (kind) => {
    expect(enUS.errors[kind]).toBeTruthy()
    expect(deDE.errors[kind]).toBeTruthy()
  })
})

describe('isCancelledRequest', () => {
  it('detects a cancelled request', () => {
    expect(isCancelledRequest(new CanceledError())).toBe(true)
  })

  it('does not treat a failed request as cancelled', () => {
    expect(isCancelledRequest(httpError(500))).toBe(false)
  })
})
