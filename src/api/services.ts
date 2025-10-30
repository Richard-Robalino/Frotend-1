import api from './axios'
import type { Service } from './types'

export async function listServices() {
  const { data } = await api.get<Service[]>('/services')
  return data
}
export async function getService(id: string) {
  const { data } = await api.get<Service>(`/services/${id}`)
  return data
}
export async function createService(input: Partial<Service>) {
  const { data } = await api.post<Service>('/services', input)
  return data
}
export async function updateService(id: string, input: Partial<Service>) {
  const { data } = await api.put<Service>(`/services/${id}`, input)
  return data
}
export async function deleteService(id: string) {
  const { data } = await api.delete(`/services/${id}`)
  return data
}
