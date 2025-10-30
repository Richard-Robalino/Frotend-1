import { useState } from 'react'

export default function ContactoPage() {
  const [form, setForm] = useState({ nombre: '', email: '', mensaje: '' })
  const [sent, setSent] = useState(false)

  function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSent(true)
  }

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="h1 mb-6">Contacto</h1>
      {sent ? (
        <div className="card p-6">
          <p>Gracias por escribirnos. Te responderemos pronto.</p>
        </div>
      ) : (
        <form onSubmit={onSubmit} className="card p-6 space-y-4">
          <div>
            <label className="label">Nombre</label>
            <input className="input" value={form.nombre} onChange={e => setForm({ ...form, nombre: e.target.value })} required />
          </div>
          <div>
            <label className="label">Correo</label>
            <input className="input" type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required />
          </div>
          <div>
            <label className="label">Mensaje</label>
            <textarea className="input h-32" value={form.mensaje} onChange={e => setForm({ ...form, mensaje: e.target.value })} required />
          </div>
          <button className="btn btn-primary">Enviar</button>
        </form>
      )}
    </div>
  )
}
