# Frontend — Lina Hernández Peluquería (React + TypeScript + Vite)

Frontend web completo para consumir el backend subido (`lina-salon-backend`) con autenticación por roles, reservas, CRUDs principales y reportes con exportación a PDF.

## Requisitos

- Node.js 18+
- Backend corriendo en `http://localhost:4000` (o cambia `VITE_API_BASE_URL`). Asegura que en el backend `.env` el `CLIENT_ORIGINS` incluya `http://localhost:5173`.

## Instalación

```bash
npm install
npm run dev
```

Crea un archivo `.env` en la raíz (Vite) con:

```
VITE_API_BASE_URL=http://localhost:4000
VITE_GOOGLE_CLIENT_ID=TU_CLIENT_ID.apps.googleusercontent.com
VITE_APP_NAME=Lina Hernández Peluquería
# Coloca 1 para demo sin endpoints de listado (agenda/historial)
VITE_USE_MOCKS=0
```

## Módulos y rutas

- **Fanpage / Home** (`/`), **Nosotros**, **FAQ**, **Servicios**, **Contacto** (maquetadas según imágenes).
- **Autenticación**: login local, Google Sign-In (solo clientes), registro de cliente, recuperación por OTP (15 min, reenviar cada 90 s).
- **Reservas**: búsqueda de disponibilidad (`/bookings/availability`), creación de reserva, página de confirmación.
- **Cliente**: perfil, mi agenda (con _mock_ si faltan endpoints), historial con filtros (día/mes/año) y calificación de 1–5 estrellas (máx. 70 caracteres, anti-groserías en backend).
- **Administrador**: CRUD de usuarios (admin/gerente/estilista), CRUD de servicios, horarios de atención (business), reportes (PDF).
- **Gerente**: igual a admin excepto CRUD de gerente.
- **Estilista**: editar perfil, gestionar horarios personales y vistas para agenda/calificaciones (penden de endpoints de listado).

### Endpoints usados (según backend subido)

- `POST /auth/register | /auth/login | /auth/google | /auth/refresh | /auth/logout`
- `POST /auth/forgot-password | /auth/reset-password`
- `GET /services | GET /services/:id | POST/PUT/DELETE /services`
- `GET /stylists`
- `GET /schedules/business | PUT /schedules/business`
- `GET /schedules/stylist/:stylistId | PUT /schedules/stylist`
- `GET /bookings/availability | POST /bookings | PUT /bookings/:id/reschedule | POST /bookings/:id/cancel`
- `POST /bookings/:id/confirm | POST /bookings/:id/complete` (solo estilista)
- `POST /ratings`
- `GET /reports/summary`
- `GET /users/me | PUT /users/me | (admin) GET/POST/PUT/DELETE /users`

> Nota: el backend ZIP **no incluye** endpoints de listado de citas por cliente/estilista/historial. El frontend implementa llamadas convencionales `GET /bookings?scope=me|stylist` que funcionarán en cuanto se agreguen. Mientras tanto se puede activar `VITE_USE_MOCKS=1` para demostración.

## Diseño

- **UI**: Tailwind CSS, componentes minimalistas y consistentes.
- **Estado y Auth**: Context + `jwt-decode`, tokens en `localStorage`, refresh automático.
- **Validación**: React Hook Form + Zod (política de contraseñas idéntica al backend).
- **PDF**: jsPDF + autoTable para exportar KPIs.
- **Accesibilidad**: labels, contraste y navegación con teclado.

## Seguridad y reglas de negocio aplicadas

- Cierre de sesión por inactividad es gestionado por el backend (sesiones con TTL dinámico).
- Políticas de reintento/bloqueo, recuperación por código OTP, validaciones de inputs y CORS según backend.

## Ajustes rápidos

- Logo e imágenes (de tu documento) en `public/assets/`.
- Textos de las páginas públicas se pueden editar en `src/pages/*`.
- Si despliegas backend en Render, cambia `VITE_API_BASE_URL` al dominio público.

¡Listo! Corre `npm run dev` y abre `http://localhost:5173`.
