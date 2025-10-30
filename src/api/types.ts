export type Role = 'ADMIN'|'GERENTE'|'ESTILISTA'|'CLIENTE';

export interface User {
  id: string;
  role: Role;
  nombre: string;
  apellido: string;
  email: string;
}

export interface LoginResponse {
  accessToken: string;
  refreshToken: string;
  user: User;
}

export interface Service {
  _id: string;
  nombre: string;
  codigo: string;
  descripcion?: string;
  precio: number;
  duracionMin: number;
  activo: boolean;
}

export interface Stylist {
  _id: string;
  nombre: string;
  apellido: string;
  email: string;
}

export interface AvailabilitySlot {
  stylistId: string;
  stylistName: string;
  times: string[]; // 'HH:mm'
}

export interface Booking {
  _id: string;
  servicioId: string;
  estilistaId: string;
  clienteId: string;
  inicio: string; // ISO
  fin: string;    // ISO
  estado: string;
  notas?: string;
  precio?: number;
}
