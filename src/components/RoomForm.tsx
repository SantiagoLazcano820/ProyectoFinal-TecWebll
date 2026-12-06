// Hooks React
import { useState } from 'react'
import type { FormEvent } from 'react'

// Tipos habitación
import type { Room, RoomData } from '../types/room'

// Props formulario
interface Props {
  room: Room | null
  onSave: (data: RoomData) => Promise<void>
  onCancel: () => void
}

const RoomForm = ({ room, onSave, onCancel }: Props) => {

  // Estados de los inputs
  const [numero, setNumero] = useState(room?.numero || '')
  const [nombre, setNombre] = useState(room?.nombre || '')
  const [tipo, setTipo] = useState(room?.tipo || 'Simple')
  const [precio, setPrecio] = useState(room ? String(room.precio) : '')
  const [capacidad, setCapacidad] = useState(room ? String(room.capacidad) : '')
  const [descripcion, setDescripcion] = useState(room?.descripcion || '')
  const [disponible, setDisponible] = useState(room?.disponible ?? true)

  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)

  // Enviar formulario
  const handleSubmit = async (e: FormEvent) => {

    e.preventDefault()
    setError('')

    // Validar campos obligatorios
    if (
      !numero.trim() ||
      !nombre.trim() ||
      !precio ||
      !capacidad ||
      !descripcion.trim()
    ) {
      setError('Complete todos los campos')
      return
    }

    // Validar número habitación
    if (!/^[0-9]+$/.test(numero)) {
      setError('El número de habitación debe ser numérico')
      return
    }

    // Validar longitud nombre
    if (nombre.trim().length < 3) {
      setError('El nombre debe tener al menos 3 caracteres')
      return
    }

    // Validar precio
    if (!Number.isFinite(Number(precio)) || Number(precio) <= 0) {
      setError('El precio debe ser mayor a cero')
      return
    }

    // Validar capacidad
    if (
      !Number.isInteger(Number(capacidad)) ||
      Number(capacidad) < 1 ||
      Number(capacidad) > 10
    ) {
      setError('Ingrese una capacidad entre 1 y 10 personas')
      return
    }

    // Validar descripción
    if (descripcion.trim().length < 10) {
      setError('La descripción debe tener al menos 10 caracteres')
      return
    }

    // Datos de la habitación
    const data: RoomData = {
      numero: numero.trim(),
      nombre: nombre.trim(),
      tipo,
      precio: Number(precio),
      capacidad: Number(capacidad),
      descripcion: descripcion.trim(),
      disponible
    }

    // Guardar habitación
    setSaving(true)

    try {

      await onSave(data)

    } catch (error) {

      setError(
        error instanceof Error
          ? error.message
          : 'No se pudo guardar la habitación'
      )

    } finally {

      setSaving(false)

    }
  }

  return (
    <section className="formulario">

      <h2>
        {room ? 'Modificar habitación' : 'Registrar habitación'}
      </h2>

      <form onSubmit={handleSubmit}>

        <label htmlFor="numero">Número de habitación</label>

        <input
          id="numero"
          type="text"
          inputMode="numeric"
          maxLength={5}
          value={numero}
          onChange={(e) => setNumero(e.target.value)}
          required
        />

        <label htmlFor="nombre">Nombre</label>

        <input
          id="nombre"
          type="text"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          minLength={3}
          required
        />

        <label htmlFor="tipo">Tipo de habitación</label>

        <select
          id="tipo"
          value={tipo}
          onChange={(e) => setTipo(e.target.value)}
        >
          <option value="Simple">Simple</option>
          <option value="Doble">Doble</option>
          <option value="Suite">Suite</option>
        </select>

        <label htmlFor="precio">Precio por noche (Bs)</label>

        <input
          id="precio"
          type="number"
          min="0.01"
          step="0.01"
          value={precio}
          onChange={(e) => setPrecio(e.target.value)}
          required
        />

        <label htmlFor="capacidad">Capacidad</label>

        <input
          id="capacidad"
          type="number"
          min="1"
          max="10"
          value={capacidad}
          onChange={(e) => setCapacidad(e.target.value)}
          required
        />

        <label htmlFor="descripcion">Descripción</label>

        <textarea
          id="descripcion"
          rows={4}
          value={descripcion}
          onChange={(e) => setDescripcion(e.target.value)}
          minLength={10}
          required
        />

        <label className="check">

          <input
            type="checkbox"
            checked={disponible}
            onChange={(e) => setDisponible(e.target.checked)}
          />

          Habitación disponible

        </label>

        {
          error && (
            <p className="error" role="alert">{error}</p>
          )
        }

        <div className="acciones">

          <button type="submit" disabled={saving}>
            {saving ? 'Guardando...' : 'Guardar'}
          </button>

          <button
            type="button"
            className="botonsecundario"
            onClick={onCancel}
            disabled={saving}
          >
            Cancelar
          </button>

        </div>

      </form>

    </section>
  )
}

export default RoomForm