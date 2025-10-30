import api from './axios'

export async function getSummaryReports() {
  const { data } = await api.get('/reports/summary')
  return data as {
    topServices: { _id: string; count: number }[];
    ratingsByStylist: { _id: string; avg: number; count: number }[];
    bookingsByStatus: { _id: string; count: number }[];
    revenueByMonth: { _id: string; total: number }[];
  }
}
