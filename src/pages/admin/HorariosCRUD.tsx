import { useEffect, useState } from 'react'
import * as S from '@api/schedules'

export default function HorariosCRUD() {
  const [doc, setDoc] = useState<any>({ days: [] })
  useEffect(() => { S.getBusinessHours().then(setDoc).catch(()=>setDoc({ days: [] })) }, [])

  function updateDay(i:number, key:'open'|'close', val:string) {
    const days = [...doc.days]
    days[i] = { ...days[i], [key]: val, dayOfWeek: i }
    setDoc({ ...doc, days })
  }
  async function save() { await S.saveBusinessHours({ days: doc.days, exceptions: doc.exceptions||[] }); alert('Guardado') }

  return (
    <div className="space-y-4">
      <h1 className="h1">Horarios de atención</h1>
      <div className="card p-4 space-y-3">
        {[0,1,2,3,4,5,6].map(i => (
          <div key={i} className="grid md:grid-cols-3 gap-2 items-end">
            <div><label className="label">Día {i}</label></div>
            <div><label className="label">Abre</label><input className="input" placeholder="08:00" value={doc.days[i]?.open||''} onChange={e=>updateDay(i,'open',e.target.value)} /></div>
            <div><label className="label">Cierra</label><input className="input" placeholder="18:00" value={doc.days[i]?.close||''} onChange={e=>updateDay(i,'close',e.target.value)} /></div>
          </div>
        ))}
        <button className="btn btn-primary" onClick={save}>Guardar</button>
      </div>
    </div>
  )
}
