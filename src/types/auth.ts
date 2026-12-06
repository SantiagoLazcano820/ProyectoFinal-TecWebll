// Usuario autenticado
export interface User {
  id: number
  usuario: string
  rol: 'Administrador' | 'Invitado' | 'Colaborador'
}

// Respuesta del login JWT
export interface LoginResponse {
  success: boolean
  token: string
  user: User
}