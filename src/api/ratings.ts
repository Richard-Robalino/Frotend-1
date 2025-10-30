import api from './axios'

export async function rateBooking(input: { bookingId: string; estrellas: number; comentario?: string }) {
  const { data } = await api.post('/ratings', input)
  return data
}
