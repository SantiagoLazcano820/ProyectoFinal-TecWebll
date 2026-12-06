// Navegación entre rutas
import { Link, useNavigate } from 'react-router-dom'

// Contexto autenticación
import { useAuth } from '../context/AuthContext'

const Navbar = () => {

  const { user, logout, loading } = useAuth()
  const navigate = useNavigate()

  // Cerrar sesión
  const handleLogout = async () => {

    await logout()
    navigate('/login')
  }

  return (
    <header className="barra">

      <Link to="/" className="marca">
        <span>IMPERIAL</span>
        <small>HOTEL & SUITES</small>
      </Link>

      <nav aria-label="Navegación principal">

        <Link to="/">Inicio</Link>

        {
          user?.rol === 'Administrador' && (
            <Link to="/admin">Administración</Link>
          )
        }

        {
          user?.rol === 'Invitado' && (
            <Link to="/guest">Habitaciones</Link>
          )
        }

        {
          !user && !loading && (
            <Link to="/login" className="boton">
              Iniciar sesión
            </Link>
          )
        }

        {
          user && (
            <>
              <span className="datosusuario">
                {user.usuario} | {user.rol}
              </span>

              <button onClick={handleLogout}>
                Cerrar sesión
              </button>
            </>
          )
        }

      </nav>

    </header>
  )
}

export default Navbar