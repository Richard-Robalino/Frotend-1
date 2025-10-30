import { useEffect, useState } from 'react'
import * as API from '@api/services'
import type { Service } from '@api/types'

export default function ServicesPage() {
  const [items, setItems] = useState<Service[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    API.listServices().then(setItems).finally(() => setLoading(false))
  }, [])

  return (
    <div className="space-y-6">
      <h1 className="h1">Servicios</h1>
      {loading ? <p>Cargando...</p> : (
        <div className="grid md:grid-cols-3 gap-6">
          {items.map(s => (
            <div key={s._id} className="card p-4">
              <h3 className="h3">{s.nombre}</h3>
              <p className="text-gray-600">{s.descripcion}</p>
              <p className="mt-2 font-semibold">${s.precio.toFixed(2)} · {s.duracionMin} min</p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
