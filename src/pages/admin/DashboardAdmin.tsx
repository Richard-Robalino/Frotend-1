import { Link } from 'react-router-dom'
import RoleBadge from '@components/RoleBadge'

export default function DashboardAdmin() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="h1">Panel de Administración</h1>
        <RoleBadge role="ADMIN" />
      </div>
      <div className="grid md:grid-cols-3 gap-4">
        <Link to="/admin/usuarios" className="card p-6 hover:shadow-md">
          <h3 className="h3">Usuarios</h3><p className="text-gray-600">CRUD</p>
        </Link>
        <Link to="/admin/servicios" className="card p-6 hover:shadow-md">
          <h3 className="h3">Servicios</h3><p className="text-gray-600">CRUD</p>
        </Link>
        <Link to="/admin/horarios" className="card p-6 hover:shadow-md">
          <h3 className="h3">Horarios</h3><p className="text-gray-600">Jornada y excepciones</p>
        </Link>
        <Link to="/admin/citas" className="card p-6 hover:shadow-md">
          <h3 className="h3">Citas</h3><p className="text-gray-600">CRUD</p>
        </Link>
        <Link to="/admin/reportes" className="card p-6 hover:shadow-md">
          <h3 className="h3">Reportes</h3><p className="text-gray-600">KPIs y PDF</p>
        </Link>
      </div>
    </div>
  )
}
