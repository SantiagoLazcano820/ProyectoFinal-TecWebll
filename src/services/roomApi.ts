// Librería HTTP para consumir APIs
import axios from 'axios'

// Tipos de habitación
import type { Room, RoomData } from '../types/room'

// Instancia principal de Axios
const API = axios.create({
  baseURL: 'https://6b149cfaaa93651fbc35f90c.mockapi.io/api/v1',
  headers: {
    'Content-Type': 'application/json'
  },
  timeout: 15000
})

// GET: Obtener habitaciones
export const getRooms = async () => {

  const response = await API.get<Room[]>('/rooms')

  return response.data
}

// POST: Registrar habitación
export const createRoom = async (room: RoomData) => {

  const response = await API.post<Room>('/rooms', room)

  return response.data
}

// PUT: Modificar habitación
export const updateRoom = async (
  id: string,
  room: RoomData
) => {

  const response = await API.put<Room>(
    `/rooms/${id}`,
    room
  )

  return response.data
}

// DELETE: Eliminar habitación
export const deleteRoom = async (id: string) => {

  const response = await API.delete(`/rooms/${id}`)

  return response.data
}