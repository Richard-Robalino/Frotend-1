import api from './axios'
import type { LoginResponse } from './types'

export async function registerClient(input: any) {
  const { data } = await api.post('/auth/register', input)
  return data
}

export async function login(input: { email: string; password: string }) {
  const { data } = await api.post<LoginResponse>('/auth/login', input)
  return data
}

export async function googleSignIn(idToken: string) {
  const { data } = await api.post<LoginResponse>('/auth/google', { idToken })
  return data
}

export async function forgotPassword(email: string) {
  const { data } = await api.post('/auth/forgot-password', { email })
  return data
}

export async function resetPassword(email: string, code: string, newPassword: string) {
  const { data } = await api.post('/auth/reset-password', { email, code, newPassword })
  return data
}

export async function logout() {
  const { data } = await api.post('/auth/logout', {})
  return data
}
