import { Link } from 'react-router-dom'
import Seo from '../components/Seo'

const NotFoundPage = () => {

  return (
    <section className="paginaerror">

      <Seo
        title="Página no encontrada"
        description="La página solicitada no existe."
        privatePage
      />

      <strong>404</strong>

      <h1>Página no encontrada</h1>

      <p>Lo sentimos, la página que buscas no existe.</p>

      <Link to="/" className="boton">
        Volver al inicio
      </Link>

    </section>
  )
}

export default NotFoundPage