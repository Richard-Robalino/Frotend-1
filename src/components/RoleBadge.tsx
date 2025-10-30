import type { Role } from '@api/types'

const map: Record<Role, string> = {
  ADMIN: 'Administrador',
  GERENTE: 'Gerente',
  ESTILISTA: 'Estilista',
  CLIENTE: 'Cliente'
}

export default function RoleBadge({ role }: { role: Role }) {
  return <span className="badge">Sesión: {map[role]}</span>
}
