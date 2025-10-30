import api from './axios'

export async function getBusinessHours() {
  const { data } = await api.get('/schedules/business')
  return data
}
export async function saveBusinessHours(input: any) {
  const { data } = await api.put('/schedules/business', input)
  return data
}
export async function getStylistSchedules(stylistId: string) {
  const { data } = await api.get(`/schedules/stylist/${stylistId}`)
  return data
}
export async function upsertStylistSchedule(input: any) {
  const { data } = await api.put('/schedules/stylist', input)
  return data
}
