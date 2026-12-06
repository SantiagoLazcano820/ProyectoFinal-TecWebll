// Hooks de React
import {
  createContext,
  useContext,
  useEffect,
  useState
} from 'react'

import type { ReactNode } from 'react'

// Funciones API JWT
import {
  loginRequest,
  verifyRequest,
  logoutRequest
} from '../services/authApi'

// Tipo User
import type { User } from '../types/auth'

// Estructura global del contexto
interface AuthContextProps {
  user: User | null
  loading: boolean
  login: (
    usuario: string,
    password: string
  ) => Promise<User | null>
  logout: () => Promise<void>
}

// Contexto global autenticación
const AuthContext = createContext({} as AuthContextProps)

// Provider principal JWT
export const AuthProvider = (
  { children }: { children: ReactNode }
) => {

  // Estado usuario
  const [user, setUser] = useState<User | null>(null)

  // Estado loading
  const [loading, setLoading] = useState(true)

  // Verificar sesión al iniciar aplicación
  useEffect(() => {
    verificarSesion()
  }, [])

  // Validar token JWT
  const verificarSesion = async () => {

    // Obtener token
    const token = localStorage.getItem('token')

    // Si no existe token
    if (!token) {
      setLoading(false)
      return
    }

    try {

      // Verificar JWT backend
      const response = await verifyRequest()

      if (!response.user || response.success === false) {
        throw new Error('Sesión inválida')
      }

      // Guardar usuario válido
      setUser(response.user)

    } catch {

      // Token inválido
      localStorage.removeItem('token')
      setUser(null)

    }

    setLoading(false)
  }

  // Login usuario
  const login = async (
    usuario: string,
    password: string
  ) => {

    try {

      // Consumir login API
      const response = await loginRequest(usuario, password)

      if (!response.success || !response.token || !response.user) {
        return null
      }

      // Guardar JWT
      localStorage.setItem('token', response.token)

      // Guardar usuario
      setUser(response.user)

      return response.user

    } catch {

      return null

    }
  }

  // Logout sistema
  const logout = async () => {

    try {

      await logoutRequest()

    } catch {

      // Eliminar sesión local aunque falle la API

    }

    localStorage.removeItem('token')
    setUser(null)
  }

  // Compartir autenticación global
  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

// Hook personalizado autenticación
export const useAuth = () => useContext(AuthContext)