import { useEffect, useState } from 'react'
import * as Users from '@api/users'

export default function UsuariosCRUD() {
  const [list, setList] = useState<any[]>([])
  const [form, setForm] = useState<any>({ role: 'GERENTE' })

  async function load() { setList(await Users.listUsers()) }
  useEffect(() => { load() }, [])

  async function save() {
    await Users.createUser(form)
    setForm({ role: 'GERENTE' })
    await load()
  }
  async function remove(id: string) {
    if (!confirm('¿Eliminar usuario?')) return
    await Users.deleteUser(id); await load()
  }

  return (
    <div className="space-y-6">
      <h1 className="h1">Usuarios</h1>
      <div className="card p-4 grid md:grid-cols-6 gap-3">
        <div><label className="label">Rol</label>
          <select className="input" value={form.role} onChange={e => setForm({ ...form, role: e.target.value })}>
            <option>ADMIN</option><option>GERENTE</option><option>ESTILISTA</option>
          </select>
        </div>
        {['nombre','apellido','cedula','telefono','email','password'].map(k => (
          <div key={k}><label className="label">{k[0].toUpperCase()+k.slice(1)}</label>
            <input className="input" value={form[k]||''} onChange={e => setForm({ ...form, [k]: e.target.value })} /></div>
        ))}
        <div><label className="label">Género</label>
          <select className="input" value={form.genero||''} onChange={e => setForm({ ...form, genero: e.target.value })}>
            <option value="">Seleccione</option><option value="M">M</option><option value="F">F</option><option value="O">O</option>
          </select>
        </div>
        <div className="md:col-span-6"><button className="btn btn-primary w-full" onClick={save}>Crear</button></div>
      </div>

      <div className="card p-4">
        <table className="table">
          <thead><tr><th>Nombre</th><th>Rol</th><th>Correo</th><th></th></tr></thead>
          <tbody>
            {list.map(u => (
              <tr key={u.id}>
                <td>{u.nombre} {u.apellido}</td>
                <td>{u.role}</td>
                <td>{u.email}</td>
                <td><button className="btn btn-outline" onClick={() => remove(u.id)}>Eliminar</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
