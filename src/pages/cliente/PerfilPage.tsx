import { useEffect, useState } from 'react'
import * as Users from '@api/users'

export default function PerfilPage() {
  const [me, setMe] = useState<any>({})

  useEffect(() => { Users.me().then(setMe) }, [])

  async function save() {
    await Users.updateMyProfile({ telefono: me.telefono, genero: me.genero, password: me.password })
    alert('Perfil actualizado')
  }

  return (
    <div className="max-w-2xl space-y-4">
      <h1 className="h1">Mi perfil</h1>
      <div className="card p-4 grid md:grid-cols-2 gap-3">
        <div><label className="label">Nombre</label><input className="input" value={me.nombre||''} readOnly /></div>
        <div><label className="label">Apellido</label><input className="input" value={me.apellido||''} readOnly /></div>
        <div><label className="label">Correo</label><input className="input" value={me.email||''} readOnly /></div>
        <div><label className="label">Teléfono</label><input className="input" value={me.telefono||''} onChange={e=>setMe({...me, telefono:e.target.value})} /></div>
        <div><label className="label">Género</label>
          <select className="input" value={me.genero||''} onChange={e=>setMe({...me, genero:e.target.value})}>
            <option value="">Seleccione</option><option value="M">Masculino</option><option value="F">Femenino</option><option value="O">Otro</option>
          </select>
        </div>
        <div><label className="label">Nueva contraseña</label><input className="input" type="password" onChange={e=>setMe({...me, password:e.target.value})} /></div>
        <div className="md:col-span-2"><button className="btn btn-primary w-full" onClick={save}>Guardar cambios</button></div>
      </div>
    </div>
  )
}
