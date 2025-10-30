import axios from 'axios'
import { getTokens, setTokens, clearTokens } from '@utils/tokens'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000',
  withCredentials: false
})

api.interceptors.request.use((config) => {
  const { accessToken } = getTokens()
  if (accessToken) {
    config.headers = config.headers || {}
    config.headers['Authorization'] = `Bearer ${accessToken}`
  }
  return config
})

let isRefreshing = false
let queue: {resolve: (v?: unknown) => void, reject: (r?: any) => void}[] = []

function processQueue(error: any, token: string | null = null) {
  queue.forEach(p => error ? p.reject(error) : p.resolve(token))
  queue = []
}

api.interceptors.response.use(r => r, async (error) => {
  const original = error.config
  if (error.response?.status === 401 && !original._retry) {
    if (isRefreshing) {
      return new Promise((resolve, reject) => queue.push({resolve, reject})).then(() => api(original))
    }
    original._retry = true
    isRefreshing = true
    try {
      const { refreshToken } = getTokens()
      if (!refreshToken) throw error
      const resp = await axios.post((import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000') + '/auth/refresh', { refreshToken })
      setTokens(resp.data.accessToken, resp.data.refreshToken)
      processQueue(null, resp.data.accessToken)
      return api(original)
    } catch (e) {
      processQueue(e, null)
      clearTokens()
      window.location.href = '/login'
      return Promise.reject(e)
    } finally {
      isRefreshing = false
    }
  }
  return Promise.reject(error)
})

export default api
