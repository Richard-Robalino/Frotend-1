import { useEffect, useState } from 'react'
import * as S from '@api/services'

export default function ServiciosCRUD() {
  const [list, setList] = useState<any[]>([])
  const [form, setForm] = useState<any>({ activo: true })

  async function load() { setList(await S.listServices()) }
  useEffect(() => { load() }, [])

  async function save() {
    if (form._id) await S.updateService(form._id, form)
    else await S.createService(form)
    setForm({ activo: true }); await load()
  }
  async function edit(item: any) { setForm(item) }
  async function remove(id: string) {
    if (!confirm('¿Eliminar servicio?')) return
    await S.deleteService(id); await load()
  }

  return (
    <div className="space-y-6">
      <h1 className="h1">Servicios</h1>
      <div className="card p-4 grid md:grid-cols-6 gap-3">
        <div><label className="label">Nombre</label><input className="input" value={form.nombre||''} onChange={e => setForm({ ...form, nombre: e.target.value })} /></div>
        <div><label className="label">Código</label><input className="input" value={form.codigo||''} onChange={e => setForm({ ...form, codigo: e.target.value })} /></div>
        <div><label className="label">Precio</label><input className="input" type="number" value={form.precio||''} onChange={e => setForm({ ...form, precio: Number(e.target.value) })} /></div>
        <div><label className="label">Duración (min)</label><input className="input" type="number" value={form.duracionMin||''} onChange={e => setForm({ ...form, duracionMin: Number(e.target.value) })} /></div>
        <div><label className="label">Activo</label>
          <select className="input" value={String(form.activo)} onChange={e => setForm({ ...form, activo: e.target.value === 'true' })}>
            <option value="true">Sí</option><option value="false">No</option>
          </select>
        </div>
        <div className="md:col-span-6"><label className="label">Descripción</label><textarea className="input h-24" value={form.descripcion||''} onChange={e => setForm({ ...form, descripcion: e.target.value })}/></div>
        <div className="md:col-span-6"><button className="btn btn-primary w-full" onClick={save}>{form._id ? 'Actualizar' : 'Crear'}</button></div>
      </div>

      <div className="card p-4">
        <table className="table">
          <thead><tr><th>Servicio</th><th>Precio</th><th>Duración</th><th>Activo</th><th></th></tr></thead>
          <tbody>
            {list.map(s => (
              <tr key={s._id}>
                <td>{s.nombre}</td><td>${s.precio}</td><td>{s.duracionMin} min</td><td>{s.activo ? 'Sí' : 'No'}</td>
                <td className="space-x-2">
                  <button className="btn btn-outline" onClick={() => edit(s)}>Editar</button>
                  <button className="btn btn-outline" onClick={() => remove(s._id)}>Eliminar</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
