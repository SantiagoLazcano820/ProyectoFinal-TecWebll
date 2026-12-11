import {
  createContext,
  useContext,
  useEffect,
  useState
} from 'react'

import type { ReactNode } from 'react'

import {
  loginRequest,
  verifyRequest,
  logoutRequest
} from '../services/authApi'

import type { User } from '../types/auth'

interface AuthContextProps {
  user: User | null
  loading: boolean
  login: (
    usuario: string,
    password: string
  ) => Promise<User | null>
  logout: () => Promise<void>
}

const AuthContext = createContext({} as AuthContextProps)

export const AuthProvider = (
  { children }: { children: ReactNode }
) => {

  const [user, setUser] = useState<User | null>(null)

  const [loading, setLoading] = useState(true)

  useEffect(() => {
    verificarSesion()
  }, [])

  const verificarSesion = async () => {

    const token = localStorage.getItem('token')

    if (!token) {
      setLoading(false)
      return
    }

    try {

      const response = await verifyRequest()

      if (!response.user || response.success === false) {
        throw new Error('Sesión inválida')
      }

      setUser(response.user)

    } catch {

      localStorage.removeItem('token')
      setUser(null)

    }

    setLoading(false)
  }

  const login = async (
    usuario: string,
    password: string
  ) => {

    try {

      const response = await loginRequest(usuario, password)

      if (!response.success || !response.token || !response.user) {
        return null
      }

      localStorage.setItem('token', response.token)

      setUser(response.user)

      return response.user

    } catch {

      return null

    }
  }

  const logout = async () => {

    try {

      await logoutRequest()

    } catch {
    }

    localStorage.removeItem('token')
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)