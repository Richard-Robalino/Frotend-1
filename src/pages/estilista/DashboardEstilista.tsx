import { Link } from 'react-router-dom'
import RoleBadge from '@components/RoleBadge'

export default function DashboardEstilista() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="h1">Panel de Estilista</h1>
        <RoleBadge role="ESTILISTA" />
      </div>
      <div className="grid md:grid-cols-3 gap-4">
        <Link to="/estilista/horarios" className="card p-6 hover:shadow-md"><h3 className="h3">Mis horarios</h3></Link>
        <Link to="/estilista/agenda" className="card p-6 hover:shadow-md"><h3 className="h3">Mi agenda</h3></Link>
        <Link to="/estilista/reportes" className="card p-6 hover:shadow-md"><h3 className="h3">Mis calificaciones</h3></Link>
      </div>
    </div>
  )
}
