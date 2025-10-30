import { useParams, Link } from 'react-router-dom'

export default function ConfirmacionPage() {
  const { id } = useParams()
  return (
    <div className="max-w-xl mx-auto card p-6 text-center space-y-3">
      <h1 className="h1">¡Reserva realizada!</h1>
      <p className="text-gray-700">Tu código de reserva es:</p>
      <p className="text-2xl font-bold">{id}</p>
      <div className="flex gap-3 justify-center mt-4">
        <Link className="btn btn-primary" to="/cliente/agenda">Ver mi agenda</Link>
        <Link className="btn btn-outline" to="/servicios">Seguir explorando</Link>
      </div>
    </div>
  )
}
