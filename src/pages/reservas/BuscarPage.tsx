import { useEffect, useState } from 'react'
import * as Svcs from '@api/services'
import * as Styl from '@api/stylists'
import * as Book from '@api/bookings'
import dayjs from 'dayjs'
import { useNavigate } from 'react-router-dom'

export default function BuscarReservaPage() {
  const nav = useNavigate()
  const [services, setServices] = useState<any[]>([])
  const [stylists, setStylists] = useState<any[]>([])
  const [serviceId, setServiceId] = useState('')
  const [stylistId, setStylistId] = useState('')
  const [date, setDate] = useState(dayjs().format('YYYY-MM-DD'))
  const [availability, setAvailability] = useState<{ stylistId: string; stylistName: string; times: string[] }[]>([])

  useEffect(() => {
    Svcs.listServices().then(setServices)
    Styl.listStylists().then(setStylists)
  }, [])

  async function search() {
    const res = await Book.availability({ date, serviceId, stylistId: stylistId || undefined })
    setAvailability(res.slots)
  }

  async function reservar(stylistId: string, time: string) {
    const inicio = dayjs(`${date}T${time}:00`).toISOString()
    const created = await Book.createBooking({ servicioId: serviceId, estilistaId: stylistId, inicio })
    nav(`/reservas/ok/${created._id}`)
  }

  return (
    <div className="space-y-6">
      <h1 className="h1">Buscar disponibilidad</h1>
      <div className="card p-4 grid md:grid-cols-4 gap-3">
        <div>
          <label className="label">Servicio</label>
          <select className="input" value={serviceId} onChange={e => setServiceId(e.target.value)}>
            <option value="">Seleccione</option>
            {services.map((s:any) => <option key={s._id} value={s._id}>{s.nombre}</option>)}
          </select>
        </div>
        <div>
          <label className="label">Estilista (opcional)</label>
          <select className="input" value={stylistId} onChange={e => setStylistId(e.target.value)}>
            <option value="">Cualquiera</option>
            {stylists.map((s:any) => <option key={s._id} value={s._id}>{s.nombre} {s.apellido}</option>)}
          </select>
        </div>
        <div>
          <label className="label">Fecha</label>
          <input className="input" type="date" value={date} onChange={e => setDate(e.target.value)} />
        </div>
        <div className="flex items-end">
          <button className="btn btn-primary w-full" onClick={search} disabled={!serviceId}>Buscar</button>
        </div>
      </div>

      {availability.length > 0 && (
        <div className="space-y-4">
          <h2 className="h2">Horarios disponibles</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {availability.map(slot => (
              <div key={slot.stylistId} className="card p-4">
                <h3 className="h3">{slot.stylistName}</h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {slot.times.map(t => (
                    <button key={t} className="btn btn-outline" onClick={() => reservar(slot.stylistId, t)}>
                      {t}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
