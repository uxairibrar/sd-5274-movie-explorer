import axios from 'axios'
import { setupMockApi } from './mock/handlers'

/**
 * Shared Axios instance; every request goes through it. The app has no real backend,
 * so the mock is always installed. Switching to a real API means setting `baseURL`
 * and removing `setupMockApi`.
 */
export const apiClient = axios.create({
  baseURL: '/api',
  timeout: 10_000,
})

setupMockApi(apiClient)
