import React, { useState } from 'react'
import './Admin.css'

const ActualizarComentario = ({ comentario, onClose }) => {
  const [formData, setFormData] = useState({
    nombre: comentario.nombre,
    correo: comentario.correo,
    comentario: comentario.comentario,
    calificacion: comentario.calificacion
  })

  const handleChange = e => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async e => {
    e.preventDefault()

    try {
      const res = await fetch('http://localhost/mig/api/actualizarComentario.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: comentario.id,
          ...formData
        })
      })

      const data = await res.json()

      if (data.success) {
        alert('Comentario actualizado correctamente')
        onClose()
      } else {
        alert('Error al actualizar: ' + (data.message || ''))
      }
    } catch (err) {
      console.error(err)
      alert('Error al conectar con el servidor')
    }
  }

  return (
    <div className="comentario-modal-overlay">
      <div className="comentario-modal-contenido">
        <button className="comentario-modal-cerrar" onClick={onClose}>✖</button>
        <h2>Editar Comentario</h2>
        <form onSubmit={handleSubmit} className="comentario-formulario">
          <input
            type="text"
            name="nombre"
            value={formData.nombre}
            onChange={handleChange}
            required
          />
          <input
            type="email"
            name="correo"
            value={formData.correo}
            onChange={handleChange}
            required
          />
          <textarea
            name="comentario"
            value={formData.comentario}
            onChange={handleChange}
            required
          />
          <input
            type="number"
            name="calificacion"
            min="1"
            max="5"
            value={formData.calificacion}
            onChange={handleChange}
            required
          />
          <button type="submit">Guardar cambios</button>
        </form>
      </div>
    </div>
  )
}

export default ActualizarComentario
