// Navegación
import { Link } from 'react-router-dom'

// Contexto autenticación
import { useAuth } from '../context/AuthContext'

// SEO
import Seo from '../components/Seo'

// Imágenes
import hotel from '../assets/hotel.jpg'
import habitacion from '../assets/habitacion.jpg'
import restaurante from '../assets/restaurante.jpg'
import spa from '../assets/spa.jpg'

const Home = () => {

  const { user } = useAuth()

  let ruta = '/login'

  if (user?.rol === 'Administrador') {
    ruta = '/admin'
  }

  if (user?.rol === 'Invitado') {
    ruta = '/guest'
  }

  return (
    <>

      <Seo
        title="Inicio"
        description="Imperial Hotel, habitaciones de lujo, gastronomía y bienestar en Bolivia."
      />

      {/* Portada principal */}
      <section className="hero">

        <img
          src={hotel}
          alt="Instalaciones del Imperial Hotel"
          width={1600}
          height={900}
          fetchPriority="high"
        />

        <div className="hero-contenido">

          <p className="estrellas">★ ★ ★ ★ ★</p>

          <h1>Imperial Hotel</h1>

          <p className="lema">El arte de la hospitalidad</p>

          <p>
            Descubre una experiencia donde el lujo,
            la elegancia y el confort se encuentran.
          </p>

          <Link to={ruta} className="boton">
            Descubrir habitaciones
          </Link>

        </div>

      </section>

      <div className="contenedor">

        <div className="titulo-seccion">

          <span>UNA EXPERIENCIA EXCLUSIVA</span>

          <h2>Descubre nuestro hotel</h2>

          <p>
            Cada detalle está pensado para ofrecerte
            una estancia inolvidable.
          </p>

        </div>

        {/* Sección habitaciones */}
        <section className="seccionhotel">

          <img
            src={habitacion}
            alt="Habitación de lujo del hotel"
            width={800}
            height={500}
            loading="lazy"
          />

          <div>

            <span className="subtitulo">01 — CONFORT</span>

            <h2>Habitaciones y suites</h2>

            <p>
              Disfruta de espacios amplios, decoración elegante
              y comodidad en cada detalle.
            </p>

            <p>
              Contamos con habitaciones simples, dobles
              y suites diseñadas para un descanso excepcional.
            </p>

          </div>

        </section>

        {/* Sección restaurante */}
        <section className="seccionhotel alternada">

          <img
            src={restaurante}
            alt="Restaurante del Grand Imperial Hotel"
            width={800}
            height={500}
            loading="lazy"
          />

          <div>

            <span className="subtitulo">02 — GASTRONOMÍA</span>

            <h2>Sabores extraordinarios</h2>

            <p>
              Descubre una propuesta gastronómica que combina
              ingredientes locales y cocina internacional.
            </p>

            <p>
              Un ambiente exclusivo para disfrutar
              momentos especiales.
            </p>

          </div>

        </section>

        {/* Sección spa */}
        <section className="seccionhotel">

          <img
            src={spa}
            alt="Piscina y spa del hotel"
            width={800}
            height={500}
            loading="lazy"
          />

          <div>

            <span className="subtitulo">03 — BIENESTAR</span>

            <h2>Spa y relajación</h2>

            <p>
              Disfruta de nuestras instalaciones de bienestar,
              piscina y espacios de relajación.
            </p>

            <p>
              Encuentra el equilibrio perfecto entre
              tranquilidad y comodidad.
            </p>

          </div>

        </section>

      </div>

    </>
  )
}

export default Home