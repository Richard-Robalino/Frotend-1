import { Link, NavLink } from 'react-router-dom'
import { useAuth } from '@contexts/AuthContext'
import RoleBadge from './RoleBadge'

export default function Navbar() {
  const { user, logout } = useAuth()
  return (
    <header className="bg-white border-b">
      <div className="container-xy flex h-16 items-center justify-between">
        <div className="flex items-center gap-3">
          <img src="/assets/logo.png" alt="logo" className="h-10 w-10 rounded-full object-cover" />
          <Link to="/" className="font-semibold text-gray-900">Lina Hernández Peluquería</Link>
        </div>
        <nav className="hidden md:flex items-center gap-6">
          <NavLink className="nav-link" to="/nosotros">Nosotros</NavLink>
          <NavLink className="nav-link" to="/servicios">Servicios</NavLink>
          <NavLink className="nav-link" to="/reservas/buscar">Reservas</NavLink>
          <NavLink className="nav-link" to="/faq">FAQ</NavLink>
          <NavLink className="nav-link" to="/contacto">Contacto</NavLink>
        </nav>
        <div className="flex items-center gap-3">
          {user ? (
            <>
              <RoleBadge role={user.role} />
              {user.role === 'CLIENTE' && <NavLink className="btn btn-outline" to="/cliente">Mi panel</NavLink>}
              {user.role === 'ADMIN' && <NavLink className="btn btn-outline" to="/admin">Admin</NavLink>}
              {user.role === 'GERENTE' && <NavLink className="btn btn-outline" to="/gerente">Gerencia</NavLink>}
              {user.role === 'ESTILISTA' && <NavLink className="btn btn-outline" to="/estilista">Estilista</NavLink>}
              <button className="btn btn-primary" onClick={logout}>Salir</button>
            </>
          ) : (
            <>
              <NavLink className="btn btn-outline" to="/login">Iniciar sesión</NavLink>
              <NavLink className="btn btn-primary" to="/register">Regístrame</NavLink>
            </>
          )}
        </div>
      </div>
    </header>
  )
}
