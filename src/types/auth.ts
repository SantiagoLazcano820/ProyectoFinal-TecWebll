export interface User {
  id: number
  usuario: string
  rol: 'Administrador' | 'Invitado'
}

export interface LoginResponse {
  success: boolean
  token: string
  user: User
}