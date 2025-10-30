import { useEffect, useState } from 'react'
import * as Book from '@api/bookings'

const useMocks = import.meta.env.VITE_USE_MOCKS === '1'

const sample = [
  { _id: 'B-1001', fecha: '2025-10-28', hora: '10:00', servicio: 'Corte', estilista: 'María', estado: 'SCHEDULED' },
  { _id: 'B-1002', fecha: '2025-11-03', hora: '14:30', servicio: 'Color', estilista: 'Ana', estado: 'CONFIRMED' }
]

export default function MiAgendaPage() {
  const [items, setItems] = useState<any[]>([])

  useEffect(() => {
    if (useMocks) setItems(sample)
    else Book.listMyBookings().then(setItems).catch(() => setItems([]))
  }, [])

  return (
    <div className="space-y-4">
      <h1 className="h1">Mi agenda</h1>
      <div className="card p-4">
        <table className="table">
          <thead><tr><th>Código</th><th>Fecha</th><th>Hora</th><th>Servicio</th><th>Estilista</th><th>Estado</th></tr></thead>
          <tbody>
            {items.map(it => (
              <tr key={it._id}><td>{it._id}</td><td>{it.fecha}</td><td>{it.hora}</td><td>{it.servicio}</td><td>{it.estilista}</td><td>{it.estado}</td></tr>
            ))}
          </tbody>
        </table>
        {items.length === 0 && <p className="text-gray-600">No hay citas todavía.</p>}
      </div>
    </div>
  )
}
