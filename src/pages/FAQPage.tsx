export default function FAQPage() {
  const faqs = [
    { q: '¿Cómo reprogramo una cita?', a: 'Desde Mi agenda puedes reprogramar hasta 12 horas antes.' },
    { q: '¿Puedo elegir estilista?', a: 'Sí, al reservar puedes seleccionar tu estilista preferido.' },
    { q: '¿Cómo califico el servicio?', a: 'Al finalizar, podrás puntuar de 1 a 5 estrellas y dejar un comentario.' },
  ]
  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <h1 className="h1">Preguntas frecuentes</h1>
      {faqs.map((f, i) => (
        <div key={i} className="card p-4">
          <h3 className="h3">{f.q}</h3>
          <p className="text-gray-600 mt-2">{f.a}</p>
        </div>
      ))}
    </div>
  )
}
