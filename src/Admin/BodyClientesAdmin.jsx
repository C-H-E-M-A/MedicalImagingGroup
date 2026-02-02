import React, { useState, useEffect } from 'react'
import { FaSearch, FaTimes, FaEdit, FaTrash, FaUserPlus, FaBook } from 'react-icons/fa'

import ModalDetalleCliente from './ModalDetalleCliente'
import Registro from './Registro'
import ActualizarRegistro from './ActualizarRegistro'
import EditarPermisos from './PermisosManuales'
import './Admin.css'
import { API_URL } from '../config';

const BodyClientesAdmin = () => {
  const [usuarios, setUsuarios] = useState([])
  const [busqueda, setBusqueda] = useState('')
  const [filtroRol, setFiltroRol] = useState('Todos')

  const [modalAgregarAbierto, setModalAgregarAbierto] = useState(false)
  const [modalEditarAbierto, setModalEditarAbierto] = useState(false)
  const [usuarioEditar, setUsuarioEditar] = useState(null)

  const [modalPermisosAbierto, setModalPermisosAbierto] = useState(false)
  const [usuarioPermisos, setUsuarioPermisos] = useState(null)

  const [clienteDetalle, setClienteDetalle] = useState(null)
  const [modalDetalleAbierto, setModalDetalleAbierto] = useState(false)

  const fetchUsuarios = async () => {
    try {
      const res = await fetch(`${API_URL}/usuarios.php`)
      const data = await res.json()
      setUsuarios(data)
    } catch (error) {
      console.error('Error al obtener usuarios:', error)
      setUsuarios([])
    }
  }

  useEffect(() => {
    fetchUsuarios()
  }, [])

  const handleEliminar = async (id) => {
    if (window.confirm('¿Eliminar usuario?')) {
      try {
        const response = await fetch(`${API_URL}/eliminarUsuario.php`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ id })
        });

        const result = await response.json();

        if (result.success) {
          alert('Usuario eliminado correctamente');
          fetchUsuarios();
        } else {
          alert(result.error || 'Error al eliminar');
        }
      } catch (error) {
        console.error('Error al eliminar usuario:', error);
        alert('Error de red al eliminar usuario');
      }
    }
  }


  const abrirModalEditar = (usuario) => {
    setUsuarioEditar(usuario)
    setModalEditarAbierto(true)
  }

  const abrirModalPermisos = (usuario) => {
    setUsuarioPermisos(usuario)
    setModalPermisosAbierto(true)
  }

  const abrirModalDetalle = (usuario) => {
    setClienteDetalle(usuario)
    setModalDetalleAbierto(true)
  }

  const cerrarModalDetalle = () => {
    setClienteDetalle(null)
    setModalDetalleAbierto(false)
  }

  const obtenerIniciales = (nombre) => {
    if (!nombre) return ''
    const palabras = nombre.trim().split(' ').filter(p => p.length > 0)
    return palabras.slice(0, 2).map(p => p[0]).join('').toUpperCase()
  }

  const coloresAvatar = ['#00c853', '#0288d1', '#ff7043', '#ab47bc', '#fbc02d', '#8d6e63']
  const obtenerColorAvatar = (id) => {
    const hash = id.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0)
    return coloresAvatar[hash % coloresAvatar.length]
  }

  const filtrados = usuarios.filter(u => {
    const busquedaLower = busqueda.toLowerCase()
    const coincideBusqueda =
      u.nombre?.toLowerCase().includes(busquedaLower) ||
      u.id?.toLowerCase().includes(busquedaLower) ||
      u.institucion?.toLowerCase().includes(busquedaLower)

    const coincideRol =
      filtroRol === 'Todos' || (u.rol && u.rol.toLowerCase() === filtroRol.toLowerCase())

    return coincideBusqueda && coincideRol
  })

  return (
    <div className="admin-clientes-panel">
      <h2>Clientes</h2>

      <div className="admin-buscar-wrapper">
        <FaSearch className="admin-search-icon" />
        <input
          type="text"
          placeholder="Buscar usuario..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
        />
        {busqueda && (
          <button
            className="admin-clear-btn"
            onClick={() => setBusqueda('')}
            aria-label="Limpiar búsqueda"
          >
            <FaTimes />
          </button>
        )}
      </div>

      <div className="admin-filtros-wrapper">
        <select
          value={filtroRol}
          onChange={(e) => setFiltroRol(e.target.value)}
          className="admin-select-rol"
        >
          <option value="Todos">Todos</option>
          <option value="admin">Admin</option>
          <option value="cliente">Cliente</option>
        </select>

        <button className="admin-btn-agregar" onClick={() => setModalAgregarAbierto(true)}>
          <FaUserPlus /> Agregar nuevo usuario
        </button>
      </div>

      <div className="admin-tabla-wrapper">
        <table className="admin-tabla">
          <thead>
            <tr>
              <th>ID</th>
              <th>Nombre</th>
              <th>Institución</th>
              <th>Rol</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {filtrados.map(usuario => (
              <tr key={usuario.id} className="admin-card-responsive">
                <td>{usuario.id}</td>
                <td>
                  <span className="admin-tabla-nombre">
                    <span
                      className="admin-avatar"
                      style={{ backgroundColor: obtenerColorAvatar(usuario.id) }}
                      onClick={() => abrirModalDetalle(usuario)}
                    >
                      {obtenerIniciales(usuario.nombre)}
                    </span>
                    {usuario.nombre}
                  </span>
                </td>
                <td>{usuario.institucion}</td>
                <td>{usuario.rol}</td>
                <td>
                  <button className="admin-btn-editar" onClick={() => abrirModalEditar(usuario)}>
                    <FaEdit />
                  </button>
                  <button className="admin-btn-eliminar" onClick={() => handleEliminar(usuario.id)}>
                    <FaTrash />
                  </button>
                  <button className="admin-btn-permisos" onClick={() => abrirModalPermisos(usuario)}>
                    <FaBook /> Manuales
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {modalAgregarAbierto && (
        <Registro
          onClose={() => setModalAgregarAbierto(false)}
          onGuardado={() => {
            setModalAgregarAbierto(false)
            fetchUsuarios()
          }}
        />
      )}

      {modalEditarAbierto && usuarioEditar && (
        <ActualizarRegistro
          usuario={usuarioEditar}
          onClose={() => setModalEditarAbierto(false)}
          onGuardado={() => {
            setModalEditarAbierto(false)
            fetchUsuarios()
          }}
        />
      )}

      {modalPermisosAbierto && usuarioPermisos && (
        <EditarPermisos
          usuario={usuarioPermisos}
          onClose={() => setModalPermisosAbierto(false)}
          onSave={() => {
            setModalPermisosAbierto(false)
            fetchUsuarios()
          }}
        />
      )}

      {modalDetalleAbierto && clienteDetalle && (
        <ModalDetalleCliente
          cliente={clienteDetalle}
          onClose={cerrarModalDetalle}
        />
      )}
    </div>
  )
}

export default BodyClientesAdmin
