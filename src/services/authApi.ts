import axios from 'axios'
import type { LoginResponse, User } from '../types/auth'

const API = axios.create({
  baseURL: 'https://libreriamanitas.com/apilogin',
  headers: {
    'Content-Type': 'application/json'
  },
  timeout: 15000
})

API.interceptors.request.use((config) => {

  const token = localStorage.getItem('token')

  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }

  return config
})

export const loginRequest = async (
  usuario: string,
  password: string
) => {

  const response = await API.post<LoginResponse>(
    '/login.php',
    {
      usuario,
      password
    }
  )

  return response.data
}

export const verifyRequest = async () => {

  const response = await API.get<{
    success?: boolean
    user: User
  }>('/verify.php')

  return response.data
}

export const logoutRequest = async () => {

  const response = await API.get('/logout.php')

  return response.data
}

export default API