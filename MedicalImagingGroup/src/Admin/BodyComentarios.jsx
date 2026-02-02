import React, { useState, useEffect } from 'react';
import { FaEdit, FaTrash } from 'react-icons/fa';
import Swal from 'sweetalert2';
import ActualizarComentario from './ActualizarComentario';
import './Admin.css';

const BodyComentarios = () => {
  const [comentarios, setComentarios] = useState([]);
  const [comentarioEditar, setComentarioEditar] = useState(null);
  const [filtroEstrellas, setFiltroEstrellas] = useState('Todos');

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL}/obtenerComentarios.php`)
      .then(res => res.json())
      .then(data => setComentarios(data.comentarios || []))
      .catch(err => console.error(err));
  }, []);

  const handleEliminar = async (id) => {
    const result = await Swal.fire({
      title: '¿Eliminar comentario?',
      text: 'Esta acción no se puede deshacer',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Sí, eliminar',
      cancelButtonText: 'Cancelar',
    });

    if (!result.isConfirmed) return;

    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/eliminarComentario.php`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id }),
      });

      const data = await res.json();

      if (data.success) {
        setComentarios(prev => prev.filter(c => c.id !== id));
        Swal.fire('Eliminado', 'El comentario fue eliminado.', 'success');
      } else {
        Swal.fire('Error', 'No se pudo eliminar el comentario.', 'error');
      }
    } catch (err) {
      console.error(err);
      Swal.fire('Error', 'Hubo un problema con el servidor.', 'error');
    }
  };

  const coloresAvatar = ['#0288d1', '#fbc02d', '#ab47bc', '#00c853', '#ff7043'];
  const obtenerColorAvatar = (id) => {
    const hash = id.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    return coloresAvatar[hash % coloresAvatar.length];
  };

  const obtenerIniciales = (nombre) => {
    if (!nombre) return '';
    return nombre
      .split(' ')
      .map(p => p[0])
      .join('')
      .toUpperCase();
  };

  const filtrados = comentarios.filter(c => {
    if (filtroEstrellas === 'Todos') return true;
    return Number(c.calificacion) === Number(filtroEstrellas);
  });

  return (
    <div className="comentarios-body-wrapper">
      <h2 className="comentarios-body-title">Gestión de Comentarios</h2>

      <div className="comentarios-body-panel">
        <div className="comentarios-body-filtro">
          <select
            value={filtroEstrellas}
            onChange={(e) => setFiltroEstrellas(e.target.value)}
            className="comentarios-body-select"
          >
            <option value="Todos">Todo</option>
            <option value="5">⭐⭐⭐⭐⭐</option>
            <option value="4">⭐⭐⭐⭐</option>
            <option value="3">⭐⭐⭐</option>
            <option value="2">⭐⭐</option>
            <option value="1">⭐</option>
          </select>
        </div>

        <div className="comentarios-body-listado">
          {filtrados.map(c => (
            <div key={c.id} className="comentarios-body-item">
              <div
                className="comentarios-body-avatar"
                style={{ backgroundColor: obtenerColorAvatar(c.id) }}
              >
                {obtenerIniciales(c.nombre)}
              </div>
              <div className="comentarios-body-contenido">
                <small className="comentarios-body-fecha">{c.fecha}</small>
                <h4>{c.nombre}</h4>
                <h4>{c.correo}</h4>
                <div className="comentarios-body-estrellas">
                  {'★'.repeat(Number(c.calificacion))}
                  {'☆'.repeat(5 - Number(c.calificacion))}
                </div>
                <p>{c.comentario}</p>
              </div>
              <div className="comentarios-body-acciones">
                <button className="btn-editar" onClick={() => setComentarioEditar(c)}>
                  <FaEdit /> Editar
                </button>
                <button className="btn-eliminar" onClick={() => handleEliminar(c.id)}>
                  <FaTrash /> Eliminar
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {comentarioEditar && (
        <ActualizarComentario
          comentario={comentarioEditar}
          onClose={() => setComentarioEditar(null)}
        />
      )}
    </div>
  );
};

export default BodyComentarios;
