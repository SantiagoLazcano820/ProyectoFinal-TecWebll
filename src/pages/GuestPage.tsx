// Hooks React
import { useEffect, useState } from 'react'

// API habitaciones
import { getRooms } from '../services/roomApi'

// Tipo habitación
import type { Room } from '../types/room'

// Componentes
import RoomCard from '../components/RoomCard'
import Seo from '../components/Seo'

const GuestPage = () => {

  const [rooms, setRooms] = useState<Room[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // Estado filtro
  const [tipo, setTipo] = useState('Todos')

  // Cargar habitaciones al iniciar
  useEffect(() => {
    cargarHabitaciones()
  }, [])

  // GET: Obtener habitaciones
  const cargarHabitaciones = async () => {

    setLoading(true)
    setError('')

    try {

      const data = await getRooms()

      setRooms(data)

    } catch {

      setError('No se pudieron cargar las habitaciones')

    } finally {

      setLoading(false)

    }
  }

  // Filtrar habitaciones por tipo
  const habitacionesFiltradas = rooms.filter(
    (room) => tipo === 'Todos' || room.tipo === tipo
  )

  return (
    <div className="panelcontenido">

      <Seo
        title="Habitaciones"
        description="Explore las habitaciones y suites de nuestro hotel."
        privatePage
      />

      <div className="titulo-seccion">

        <span>EXPERIENCIAS EXCLUSIVAS</span>

        <h1>Nuestras habitaciones</h1>

        <p>Encuentra el espacio ideal para tu próxima estancia.</p>

      </div>

      {/* Filtro */}
      <div className="filtros">

        <label htmlFor="filtro">Tipo de habitación</label>

        <select
          id="filtro"
          value={tipo}
          onChange={(e) => setTipo(e.target.value)}
        >
          <option value="Todos">Todas las habitaciones</option>
          <option value="Simple">Simple</option>
          <option value="Doble">Doble</option>
          <option value="Suite">Suite</option>
        </select>

      </div>

      {
        error && (
          <div>

            <p className="error" role="alert">{error}</p>

            <button onClick={cargarHabitaciones}>
              Reintentar
            </button>

          </div>
        )
      }

      {
        loading ? (

          <p className="mensaje" role="status">
            Cargando habitaciones...
          </p>

        ) : (

          <>

            {
              habitacionesFiltradas.length === 0 && !error && (
                <p>No se encontraron habitaciones</p>
              )
            }

            <section
              className="gridhabitaciones"
              aria-label="Catálogo de habitaciones"
            >

              {
                habitacionesFiltradas.map((room) => (

                  <RoomCard
                    key={room.id}
                    room={room}
                  />

                ))
              }

            </section>

          </>

        )
      }

    </div>
  )
}

export default GuestPage