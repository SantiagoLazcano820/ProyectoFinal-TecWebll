// Librería HTTP para consumir APIs
import axios from 'axios'

// Tipos de autenticación
import type { LoginResponse, User } from '../types/auth'

// Instancia principal de Axios
const API = axios.create({
  baseURL: 'https://libreriamanitas.com/apilogin',
  headers: {
    'Content-Type': 'application/json'
  },
  timeout: 15000
})

// Interceptor para enviar JWT automáticamente
API.interceptors.request.use((config) => {

  // Obtener token guardado
  const token = localStorage.getItem('token')

  // Agregar token a la cabecera HTTP
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }

  return config
})

// Login del usuario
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

// Verificar sesión JWT
export const verifyRequest = async () => {

  const response = await API.get<{
    success?: boolean
    user: User
  }>('/verify.php')

  return response.data
}

// Logout del sistema
export const logoutRequest = async () => {

  const response = await API.get('/logout.php')

  return response.data
}

export default API