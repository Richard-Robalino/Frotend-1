export default function NosotrosPage() {
  return (
    <div className="grid md:grid-cols-2 gap-8 items-start">
      <img src="/assets/about1.png" className="rounded-xl shadow" alt="Equipo" />
      <div className="space-y-4">
        <h1 className="h1">Nosotros</h1>
        <p className="text-gray-600">Somos un equipo apasionado por la belleza y el bienestar. Creemos en la atención personalizada y en resultados consistentes.</p>
        <ul className="list-disc pl-6 text-gray-700">
          <li>Profesionales con experiencia.</li>
          <li>Agendamiento en línea en tiempo real.</li>
          <li>Políticas claras de reprogramación y cancelación.</li>
        </ul>
      </div>
    </div>
  )
}
