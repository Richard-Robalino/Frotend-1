import { useEffect, useState } from 'react'
import DateFilters from '@components/DateFilters'
import StarRating from '@components/StarRating'
import * as Ratings from '@api/ratings'

export default function HistorialPage() {
  const [filters, setFilters] = useState<{day?:string; month?:string; year?:string}>({})
  const [items, setItems] = useState<any[]>([
    { bookingId: 'B-0901', fecha: '2025-09-20', servicio: 'Corte', estilista: 'María', puedeCalificar: true },
    { bookingId: 'B-0820', fecha: '2025-08-15', servicio: 'Color', estilista: 'Ana', puedeCalificar: false, estrellas: 5, comentario: 'Excelente!' }
  ])
  const [rating, setRating] = useState<Record<string,{ estrellas: number; comentario: string }>>({})

  useEffect(() => {
    // TODO: cargar historial real cuando el backend exponga listados de reservas.
  }, [])

  async function enviarCalificacion(bid: string) {
    const r = rating[bid]
    if (!r) return
    await Ratings.rateBooking({ bookingId: bid, estrellas: r.estrellas, comentario: r.comentario })
    alert('¡Gracias por tu calificación!')
  }

  return (
    <div className="space-y-6">
      <h1 className="h1">Historial y calificaciones</h1>
      <DateFilters value={filters} onChange={setFilters} />

      <div className="card p-4 space-y-4">
        {items.map(it => (
          <div key={it.bookingId} className="border-b last:border-0 pb-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-medium">{it.servicio} · {it.estilista}</p>
                <p className="text-gray-600 text-sm">{it.fecha}</p>
              </div>
              {it.puedeCalificar ? (
                <div className="flex items-center gap-3">
                  <StarRating value={rating[it.bookingId]?.estrellas || 0} onChange={(v) => setRating({ ...rating, [it.bookingId]: { ...(rating[it.bookingId]||{comentario:''}), estrellas: v } })} />
                  <input className="input" placeholder="Comentario (máx. 70)" maxLength={70} onChange={e => setRating({ ...rating, [it.bookingId]: { ...(rating[it.bookingId]||{estrellas:0}), comentario: e.target.value } })} />
                  <button className="btn btn-primary" onClick={() => enviarCalificacion(it.bookingId)}>Enviar</button>
                </div>
              ) : (
                <div className="text-sm text-gray-600">Calificado: {'★'.repeat(it.estrellas||0)}</div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
