import { Link } from 'react-router-dom'

export default function HomePage() {
  return (
    <div className="space-y-10">
      <section className="card p-8 grid md:grid-cols-2 gap-8 items-center">
        <div className="space-y-4">
          <h1 className="h1">Tu estilo, tu momento.</h1>
          <p className="text-gray-600">Reserva en línea, elige tu estilista favorito y disfruta una experiencia profesional.</p>
          <div className="flex gap-3">
            <Link className="btn btn-primary" to="/reservas/buscar">Reservar ahora</Link>
            <Link className="btn btn-outline" to="/servicios">Ver servicios</Link>
          </div>
        </div>
        <img src="/assets/hero.png" alt="salón" className="rounded-xl shadow-lg" />
      </section>

      <section className="grid md:grid-cols-3 gap-6">
        {[
          { title: 'Cortes y peinados', img: '/assets/card1.png' },
          { title: 'Color y mechas', img: '/assets/card2.png' },
          { title: 'Tratamientos', img: '/assets/card3.png' }
        ].map((c, i) => (
          <div key={i} className="card p-4">
            <img src={c.img} alt="" className="w-full h-40 object-cover rounded-lg" />
            <h3 className="h3 mt-3">{c.title}</h3>
            <p className="text-gray-600 mt-1">Profesionales certificados, materiales de calidad y puntualidad.</p>
          </div>
        ))}
      </section>

      <section className="card p-6 flex items-center justify-between">
        <p className="text-gray-700">¿Primera vez? Crea tu cuenta para acceder a tu agenda y promociones.</p>
        <Link to="/register" className="btn btn-primary">Regístrate</Link>
      </section>
    </div>
  )
}
