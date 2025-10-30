import api from './axios'
import type { Stylist } from './types'

export async function listStylists() {
  const { data } = await api.get<Stylist[]>('/stylists')
  return data
}
