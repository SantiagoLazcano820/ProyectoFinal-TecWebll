import { Link } from 'react-router-dom'
import Seo from '../components/Seo'

const UnauthorizedPage = () => {

  return (
    <section className="paginaerror">

      <Seo
        title="Acceso denegado"
        description="No dispone de permisos para acceder."
        privatePage
      />

      <strong>403</strong>

      <h1>Acceso denegado</h1>

      <p>No tienes los permisos necesarios para ingresar.</p>

      <Link to="/" className="boton">
        Volver al inicio
      </Link>

    </section>
  )
}

export default UnauthorizedPage