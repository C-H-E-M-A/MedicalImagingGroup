import React, { useState } from 'react'
import './Admin.css'

const RegistroManual = ({ onClose }) => {
  const [titulo, setTitulo] = useState('')
  const [descripcion, setDescripcion] = useState('')
  const [archivo, setArchivo] = useState(null)

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!titulo.trim() || !archivo) {
      alert('El título y archivo PDF son obligatorios.')
      return
    }

    const formData = new FormData()
    formData.append('titulo', titulo.trim())
    formData.append('descripcion', descripcion.trim())
    formData.append('archivo', archivo)

    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/registrarManual.php`, {
        method: 'POST',
        body: formData
      })

      const data = await response.json()

      if (data.success) {
        alert('Manual registrado correctamente.')
        onClose()
      } else {
        alert('Error: ' + data.message)
      }
    } catch (error) {
      console.error('Error al registrar manual:', error)
      alert('Ocurrió un error al guardar.')
    }
  }

  return (
    <div className="modal-admin-overlay">
      <div className="modal-admin-contenido">
        <button className="modal-admin-cerrar" onClick={onClose}>✖</button>
        <h3 className="modal-admin-titulo">Registrar Nuevo Manual</h3>

        <form onSubmit={handleSubmit} className="modal-admin-formulario" encType="multipart/form-data">
          <input
            type="text"
            placeholder="Título del manual"
            value={titulo}
            onChange={(e) => setTitulo(e.target.value)}
            required
          />

          <input
            type="text"
            placeholder="Descripción (opcional)"
            value={descripcion}
            onChange={(e) => setDescripcion(e.target.value)}
          />

          <input
            type="file"
            accept=".pdf"
            onChange={(e) => setArchivo(e.target.files[0])}
            required
          />

          <button type="submit">Registrar</button>
        </form>
      </div>
    </div>
  )
}

export default RegistroManual
