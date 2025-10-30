import api from './axios'

export async function availability(params: { date: string; serviceId: string; stylistId?: string }) {
  const { data } = await api.get('/bookings/availability', { params })
  return data as { slots: { stylistId: string; stylistName: string; times: string[] }[] }
}

export async function createBooking(input: { servicioId: string; estilistaId: string; inicio: string; notas?: string }) {
  const { data } = await api.post('/bookings', input)
  return data
}

export async function rescheduleBooking(id: string, inicio: string) {
  const { data } = await api.put(`/bookings/${id}/reschedule`, { inicio })
  return data
}

export async function cancelBooking(id: string, motivo: string) {
  const { data } = await api.post(`/bookings/${id}/cancel`, { motivo })
  return data
}

// NOTE: The backend zip does not expose endpoints to list bookings for a user or stylist.
// We provide conventional endpoints below for when the backend adds them.
// Meanwhile, if VITE_USE_MOCKS === '1', the UI will display local mock data.
export async function listMyBookings(): Promise<any[]> {
  const { data } = await api.get('/bookings?scope=me')
  return data
}
export async function listStylistBookings(query?: { date?: string }) {
  const { data } = await api.get('/bookings?scope=stylist', { params: query })
  return data
}
