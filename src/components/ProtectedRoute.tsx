// Redirección entre rutas
import { Navigate } from 'react-router-dom'

// Tipo React para componentes hijos
import type { ReactNode } from 'react'

// Hook autenticación global
import { useAuth } from '../context/AuthContext'

// Props del componente
interface Props {
  children: ReactNode
  allowedRole: 'Administrador' | 'Invitado'
}

// Componente protección rutas
const ProtectedRoute = ({ children, allowedRole }: Props) => {

  const { user, loading } = useAuth()

  // Esperando validación JWT
  if (loading) {
    return <p className="mensaje">Cargando...</p>
  }

  // Usuario no autenticado
  if (!user) {
    return <Navigate to="/login" replace />
  }

  // Validación de roles
  if (user.rol !== allowedRole) {
    return <Navigate to="/unauthorized" replace />
  }

  // Permitir acceso
  return children
}

export default ProtectedRoute