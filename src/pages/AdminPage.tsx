// Hooks React
import { useEffect, useState } from 'react'

// Funciones API habitaciones
import {
  getRooms,
  createRoom,
  updateRoom,
  deleteRoom
} from '../services/roomApi'

// Tipos habitación
import type { Room, RoomData } from '../types/room'

// Componentes
import RoomCard from '../components/RoomCard'
import RoomForm from '../components/RoomForm'
import Seo from '../components/Seo'

const AdminPage = () => {

  // Estado habitaciones
  const [rooms, setRooms] = useState<Room[]>([])

  // Habitación seleccionada
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null)

  // Estados interfaz
  const [showForm, setShowForm] = useState(false)
  const [loading, setLoading] = useState(true)
  const [deleting, setDeleting] = useState(false)

  // Estados mensajes
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')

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

  // Mostrar formulario nuevo
  const handleNew = () => {

    setSelectedRoom(null)
    setShowForm(true)
    setMessage('')
  }

  // Mostrar formulario editar
  const handleEdit = (room: Room) => {

    setSelectedRoom(room)
    setShowForm(true)
    setMessage('')
  }

  // POST o PUT: Guardar habitación
  const handleSave = async (data: RoomData) => {

    setError('')
    setMessage('')

    // Validar número de habitación duplicado
    const existe = rooms.some(
      (room) =>
        room.numero === data.numero &&
        room.id !== selectedRoom?.id
    )

    if (existe) {
      throw new Error('Ya existe una habitación con ese número')
    }

    try {

      if (selectedRoom) {

        // PUT: Modificar
        await updateRoom(selectedRoom.id, data)

        setMessage('Habitación modificada correctamente')

      } else {

        // POST: Registrar
        await createRoom(data)

        setMessage('Habitación registrada correctamente')

      }

      setShowForm(false)
      setSelectedRoom(null)

      // Actualizar habitaciones
      await cargarHabitaciones()

    } catch {

      throw new Error('No se pudo guardar la habitación')

    }
  }

  // DELETE: Eliminar habitación
  const handleDelete = async (id: string) => {

    const confirmacion = window.confirm(
      '¿Está seguro de eliminar esta habitación?'
    )

    if (!confirmacion) {
      return
    }

    setDeleting(true)
    setError('')
    setMessage('')

    try {

      await deleteRoom(id)

      setMessage('Habitación eliminada correctamente')

      await cargarHabitaciones()

    } catch {

      setError('No se pudo eliminar la habitación')

    } finally {

      setDeleting(false)

    }
  }

  // Contar habitaciones disponibles
  const disponibles = rooms.filter(
    (room) => room.disponible
  ).length

  return (
    <div className="panelcontenido">

      <Seo
        title="Administración"
        description="Panel de administración de habitaciones."
        privatePage
      />

      <div className="titulo-seccion">

        <span>PANEL ADMINISTRADOR</span>

        <h1>Gestión de habitaciones</h1>

        <p>Administre las habitaciones de Grand Imperial Hotel.</p>

      </div>

      {/* Estadísticas */}
      <section className="estadisticas" aria-label="Resumen de habitaciones">

        <div className="estadistica">
          <strong>{rooms.length}</strong>
          <p>Total de habitaciones</p>
        </div>

        <div className="estadistica">
          <strong>{disponibles}</strong>
          <p>Disponibles</p>
        </div>

        <div className="estadistica">
          <strong>{rooms.length - disponibles}</strong>
          <p>No disponibles</p>
        </div>

      </section>

      <div className="acciones">

        <button
          onClick={handleNew}
          disabled={loading || deleting || showForm || !!error}
        >
          + Nueva habitación
        </button>

        <button
          className="botonsecundario"
          onClick={cargarHabitaciones}
          disabled={loading || deleting || showForm}
        >
          Actualizar lista
        </button>

      </div>

      {/* Mensajes */}
      {
        message && (
          <p className="exito" role="status">{message}</p>
        )
      }

      {
        error && (
          <p className="error" role="alert">{error}</p>
        )
      }

      {/* Formulario */}
      {
        showForm && (
          <RoomForm
            key={selectedRoom?.id || 'new'}
            room={selectedRoom}
            onSave={handleSave}
            onCancel={() => setShowForm(false)}
          />
        )
      }

      {/* Listado habitaciones */}
      {
        loading ? (

          <p className="mensaje" role="status">
            Cargando habitaciones...
          </p>

        ) : (

          <>

            {
              rooms.length === 0 && !error && (
                <p>No existen habitaciones registradas</p>
              )
            }

            <section
              className="gridhabitaciones"
              aria-label="Habitaciones registradas"
            >

              {
                rooms.map((room) => (

                  <RoomCard
                    key={room.id}
                    room={room}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                    disabled={showForm || deleting || !!error}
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

export default AdminPage