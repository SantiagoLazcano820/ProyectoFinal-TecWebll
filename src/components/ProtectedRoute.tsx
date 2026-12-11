import { Navigate } from 'react-router-dom'
import type { ReactNode } from 'react'
import { useAuth } from '../context/AuthContext'

interface Props {
  children: ReactNode
  allowedRole: 'Administrador' | 'Invitado'
}

const ProtectedRoute = ({ children, allowedRole }: Props) => {

  const { user, loading } = useAuth()

  if (loading) {
    return <p className="mensaje">Cargando...</p>
  }

  if (!user) {
    return <Navigate to="/login" replace />
  }

  if (user.rol !== allowedRole) {
    return <Navigate to="/unauthorized" replace />
  }

  return children
}

export default ProtectedRoute