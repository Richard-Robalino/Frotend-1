import { Link } from 'react-router-dom'
import RoleBadge from '@components/RoleBadge'

export default function DashboardCliente() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="h1">Panel de Cliente</h1>
        <RoleBadge role="CLIENTE" />
      </div>
      <div className="grid md:grid-cols-3 gap-4">
        <Link to="/cliente/perfil" className="card p-6 hover:shadow-md">
          <h3 className="h3">Información personal</h3>
          <p className="text-gray-600">Actualiza tu perfil</p>
        </Link>
        <Link to="/cliente/agenda" className="card p-6 hover:shadow-md">
          <h3 className="h3">Mi agenda</h3>
          <p className="text-gray-600">Consulta y reprograma</p>
        </Link>
        <Link to="/cliente/historial" className="card p-6 hover:shadow-md">
          <h3 className="h3">Historial y calificaciones</h3>
          <p className="text-gray-600">Filtra por fecha y califica</p>
        </Link>
      </div>
    </div>
  )
}
