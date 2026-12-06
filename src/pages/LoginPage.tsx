// Hooks React
import { useState } from 'react'
import type { FormEvent } from 'react'

// Navegación rutas
import { useNavigate } from 'react-router-dom'

// Contexto autenticación JWT
import { useAuth } from '../context/AuthContext'

// SEO
import Seo from '../components/Seo'

const LoginPage = () => {

  // Estados de los inputs
  const [usuario, setUsuario] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [sending, setSending] = useState(false)

  const { login } = useAuth()
  const navigate = useNavigate()

  // Enviar formulario login
  const handleSubmit = async (e: FormEvent) => {

    e.preventDefault()
    setError('')

    // Validar campos
    if (!usuario.trim() || !password) {
      setError('Complete todos los campos')
      return
    }

    if (usuario.trim().length < 3) {
      setError('El usuario debe tener al menos 3 caracteres')
      return
    }

    if (password.length < 6) {
      setError('La contraseña debe tener al menos 6 caracteres')
      return
    }

    // Consumir login API
    setSending(true)

    const user = await login(usuario.trim(), password)

    setSending(false)

    // Login incorrecto
    if (!user) {
      setError('Credenciales incorrectas o servicio no disponible')
      return
    }

    // Obtener rol usuario
    const rol = user.rol

    if (rol === 'Administrador') {

      navigate('/admin')

    } else if (rol === 'Invitado') {

      navigate('/guest')

    } else {

      navigate('/unauthorized')

    }
  }

  return (
    <section className="fondologin">

      <Seo
        title="Iniciar sesión"
        description="Acceso al sistema de gestión hotelera."
        privatePage
      />

      <div className="cajalogin">

        <p className="estrellas">★ ★ ★ ★ ★</p>

        <h1>Bienvenido</h1>

        <p>Ingresa a Imperial Hotel.</p>

        <form onSubmit={handleSubmit}>

          <label htmlFor="usuario">Usuario</label>

          <input
            id="usuario"
            type="text"
            placeholder="Ingrese su usuario"
            value={usuario}
            onChange={(e) => setUsuario(e.target.value)}
            autoComplete="username"
            required
          />

          <label htmlFor="password">Contraseña</label>

          <input
            id="password"
            type="password"
            placeholder="Ingrese su contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
            required
          />

          <button type="submit" disabled={sending}>
            {sending ? 'Ingresando...' : 'Iniciar sesión'}
          </button>

        </form>

        {
          error && (
            <p className="error" role="alert">{error}</p>
          )
        }

      </div>

    </section>
  )
}

export default LoginPage