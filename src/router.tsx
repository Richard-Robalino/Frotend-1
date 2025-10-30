import React from 'react'
import { createBrowserRouter, Outlet, Navigate } from 'react-router-dom'
import Navbar from '@components/Navbar'
import Footer from '@components/Footer'
import HomePage from '@pages/HomePage'
import NosotrosPage from '@pages/NosotrosPage'
import FAQPage from '@pages/FAQPage'
import ServicesPage from '@pages/ServicesPage'
import ContactoPage from '@pages/ContactoPage'
import LoginPage from '@pages/auth/LoginPage'
import RegisterPage from '@pages/auth/RegisterPage'
import ForgotPasswordPage from '@pages/auth/ForgotPasswordPage'
import ResetPasswordPage from '@pages/auth/ResetPasswordPage'
import BuscarReservaPage from '@pages/reservas/BuscarPage'
import ConfirmacionPage from '@pages/reservas/ConfirmacionPage'
import DashboardCliente from '@pages/cliente/DashboardCliente'
import PerfilCliente from '@pages/cliente/PerfilPage'
import MiAgendaPage from '@pages/cliente/MiAgendaPage'
import HistorialPage from '@pages/cliente/HistorialPage'
import DashboardAdmin from '@pages/admin/DashboardAdmin'
import PerfilAdmin from '@pages/admin/PerfilPage'
import UsuariosCRUD from '@pages/admin/UsuariosCRUD'
import ServiciosCRUD from '@pages/admin/ServiciosCRUD'
import CitasCRUD from '@pages/admin/CitasCRUD'
import HorariosCRUD from '@pages/admin/HorariosCRUD'
import ReportesAdmin from '@pages/admin/ReportesPage'
import DashboardGerente from '@pages/gerente/DashboardGerente'
import PerfilGerente from '@pages/gerente/PerfilPage'
import ReportesGerente from '@pages/gerente/ReportesPage'
import DashboardEstilista from '@pages/estilista/DashboardEstilista'
import PerfilEstilista from '@pages/estilista/PerfilPage'
import AgendaEstilista from '@pages/estilista/AgendaPage'
import HorariosEstilista from '@pages/estilista/HorariosPage'
import ReportesEstilista from '@pages/estilista/ReportesPage'
import Protected from '@components/ProtectedRoute'
import { Role } from '@api/types'

function Layout() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 container-xy py-6">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

export const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: '/', element: <HomePage /> },
      { path: '/nosotros', element: <NosotrosPage /> },
      { path: '/faq', element: <FAQPage /> },
      { path: '/servicios', element: <ServicesPage /> },
      { path: '/contacto', element: <ContactoPage /> },
      { path: '/login', element: <LoginPage /> },
      { path: '/register', element: <RegisterPage /> },
      { path: '/forgot', element: <ForgotPasswordPage /> },
      { path: '/reset', element: <ResetPasswordPage /> },
      { path: '/reservas/buscar', element: <BuscarReservaPage /> },
      { path: '/reservas/ok/:id', element: <ConfirmacionPage /> },

      // Cliente
      { path: '/cliente', element: <Protected roles={['CLIENTE']}><DashboardCliente/></Protected> },
      { path: '/cliente/perfil', element: <Protected roles={['CLIENTE']}><PerfilCliente/></Protected> },
      { path: '/cliente/agenda', element: <Protected roles={['CLIENTE']}><MiAgendaPage/></Protected> },
      { path: '/cliente/historial', element: <Protected roles={['CLIENTE']}><HistorialPage/></Protected> },

      // Admin
      { path: '/admin', element: <Protected roles={['ADMIN']}><DashboardAdmin/></Protected> },
      { path: '/admin/perfil', element: <Protected roles={['ADMIN']}><PerfilAdmin/></Protected> },
      { path: '/admin/usuarios', element: <Protected roles={['ADMIN']}><UsuariosCRUD/></Protected> },
      { path: '/admin/servicios', element: <Protected roles={['ADMIN','GERENTE']}><ServiciosCRUD/></Protected> },
      { path: '/admin/citas', element: <Protected roles={['ADMIN']}><CitasCRUD/></Protected> },
      { path: '/admin/horarios', element: <Protected roles={['ADMIN','GERENTE']}><HorariosCRUD/></Protected> },
      { path: '/admin/reportes', element: <Protected roles={['ADMIN']}><ReportesAdmin/></Protected> },

      // Gerente
      { path: '/gerente', element: <Protected roles={['GERENTE']}><DashboardGerente/></Protected> },
      { path: '/gerente/perfil', element: <Protected roles={['GERENTE']}><PerfilGerente/></Protected> },
      { path: '/gerente/reportes', element: <Protected roles={['GERENTE']}><ReportesGerente/></Protected> },

      // Estilista
      { path: '/estilista', element: <Protected roles={['ESTILISTA']}><DashboardEstilista/></Protected> },
      { path: '/estilista/perfil', element: <Protected roles={['ESTILISTA']}><PerfilEstilista/></Protected> },
      { path: '/estilista/agenda', element: <Protected roles={['ESTILISTA']}><AgendaEstilista/></Protected> },
      { path: '/estilista/horarios', element: <Protected roles={['ESTILISTA']}><HorariosEstilista/></Protected> },
      { path: '/estilista/reportes', element: <Protected roles={['ESTILISTA']}><ReportesEstilista/></Protected> },

      { path: '*', element: <Navigate to="/" /> }
    ]
  }
])
