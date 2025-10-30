import api from './axios'
import type { User } from './types'

export async function me() {
  const { data } = await api.get('/users/me')
  return data as User
}
export async function updateMyProfile(input: Partial<User> & { password?: string }) {
  const { data } = await api.put('/users/me', input)
  return data
}

export async function listUsers() {
  const { data } = await api.get('/users')
  return data as (User & { role: any; cedula?: string; telefono?: string; genero?: string; isActive?: boolean })[]
}
export async function createUser(input: any) {
  const { data } = await api.post('/users', input)
  return data
}
export async function getUser(id: string) {
  const { data } = await api.get(`/users/${id}`)
  return data
}
export async function updateUser(id: string, input: any) {
  const { data } = await api.put(`/users/${id}`, input)
  return data
}
export async function deleteUser(id: string) {
  const { data } = await api.delete(`/users/${id}`)
  return data
}
