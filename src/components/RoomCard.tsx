// Tipo habitación
import type { Room } from '../types/room'

// Imágenes habitaciones
import simple from '../assets/simple.jpg'
import doble from '../assets/doble.jpg'
import suite from '../assets/suite.jpg'

// Props del componente
interface Props {
  room: Room
  onEdit?: (room: Room) => void
  onDelete?: (id: string) => void
  disabled?: boolean
}

const RoomCard = ({ room, onEdit, onDelete, disabled }: Props) => {

  // Seleccionar imagen según tipo
  let imagen = simple

  if (room.tipo === 'Doble') {
    imagen = doble
  }

  if (room.tipo === 'Suite') {
    imagen = suite
  }

  return (
    <article className="tarjeta">

      <img
        src={imagen}
        alt={`Habitación ${room.nombre}`}
        width={640}
        height={420}
        loading="lazy"
      />

      <div className="tarjetacontenido">

        <span className="etiqueta">
          Habitación {room.numero}
        </span>

        <h2>{room.nombre}</h2>

        <p>{room.descripcion}</p>

        <p>Tipo: {room.tipo}</p>

        <p>Capacidad: {room.capacidad} personas</p>

        <p className="precio">
          Bs {Number(room.precio).toFixed(2)} / noche
        </p>

        <span className={room.disponible ? 'disponible' : 'ocupado'}>
          {room.disponible ? 'Disponible' : 'No disponible'}
        </span>

        <div className="acciones">

          {
            onEdit && (
              <button
                disabled={disabled}
                onClick={() => onEdit(room)}
              >
                Editar
              </button>
            )
          }

          {
            onDelete && (
              <button
                className="botoneliminar"
                disabled={disabled}
                onClick={() => onDelete(room.id)}
              >
                Eliminar
              </button>
            )
          }

        </div>

      </div>

    </article>
  )
}

export default RoomCard