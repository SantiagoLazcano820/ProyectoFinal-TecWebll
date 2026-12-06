// Datos de una habitación
export interface Room {
  id: string
  numero: string
  nombre: string
  tipo: string
  precio: number
  capacidad: number
  descripcion: string
  disponible: boolean
}

// Datos para registrar y modificar habitaciones
export interface RoomData {
  numero: string
  nombre: string
  tipo: string
  precio: number
  capacidad: number
  descripcion: string
  disponible: boolean
}