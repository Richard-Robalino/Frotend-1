import { useEffect, useState } from 'react'
import * as S from '@api/schedules'
import { useAuth } from '@contexts/AuthContext'

export default function HorariosEstilista() {
  const { user } = useAuth()
  const [list, setList] = useState<any[]>([])
  const [day, setDay] = useState(1)
  const [start, setStart] = useState('09:00')
  const [end, setEnd] = useState('18:00')

  useEffect(() => {
    if (user) S.getStylistSchedules(user.id).then(setList)
  }, [user])

  async function addSlot() {
    await S.upsertStylistSchedule({ stylistId: user?.id, dayOfWeek: day, slots: [{ start, end }] })
    const updated = await S.getStylistSchedules(user!.id)
    setList(updated)
  }

  return (
    <div className="space-y-4">
      <h1 className="h1">Mis horarios</h1>
      <div className="card p-4 grid md:grid-cols-4 gap-3">
        <div><label className="label">Día (0-6)</label><input className="input" type="number" value={day} onChange={e=>setDay(Number(e.target.value))} /></div>
        <div><label className="label">Inicio</label><input className="input" value={start} onChange={e=>setStart(e.target.value)} /></div>
        <div><label className="label">Fin</label><input className="input" value={end} onChange={e=>setEnd(e.target.value)} /></div>
        <div className="flex items-end"><button className="btn btn-primary w-full" onClick={addSlot}>Guardar</button></div>
      </div>

      <div className="card p-4">
        <ul className="list-disc pl-6">
          {list.map((it:any) => <li key={it._id}>Día {it.dayOfWeek} · {it.slots?.map((s:any)=>`${s.start}-${s.end}`).join(', ')}</li>)}
        </ul>
      </div>
    </div>
  )
}
