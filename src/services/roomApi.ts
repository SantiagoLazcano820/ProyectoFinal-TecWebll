import axios from 'axios'
import type { Room, RoomData } from '../types/room'

const API = axios.create({
  baseURL: 'https://6b149cfaaa93651fbc35f90c.mockapi.io/api/v1',
  headers: {
    'Content-Type': 'application/json'
  },
  timeout: 15000
})

export const getRooms = async () => {

  const response = await API.get<Room[]>('/rooms')

  return response.data
}

export const createRoom = async (room: RoomData) => {

  const response = await API.post<Room>('/rooms', room)

  return response.data
}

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

export const deleteRoom = async (id: string) => {

  const response = await API.delete(`/rooms/${id}`)

  return response.data
}