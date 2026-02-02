import React from 'react';
import './Admin.css'; // Asegúrate de que tu CSS use las nuevas clases

const ModalDetalleCliente = ({ cliente, onClose }) => {
  if (!cliente) return null;

  const obtenerIniciales = (nombre) => {
    if (!nombre) return '';
    const palabras = nombre.trim().split(' ').filter(p => p.length > 0);
    const iniciales = palabras.slice(0, 2).map(p => p[0]).join('');
    return iniciales.toUpperCase();
  };

  const coloresAvatar = ['#00c853', '#0288d1', '#ff7043', '#ab47bc', '#fbc02d', '#8d6e63'];
  const obtenerColorAvatar = (id) => {
    if (!id) return '#ccc';
    const hash = id.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    return coloresAvatar[hash % coloresAvatar.length];
  };

  return (
    <div className="admin-modal-overlay">
      <div className="admin-modal-contenido-detalle">
        <button className="admin-cerrar-modal rojo" onClick={onClose}>&times;</button>

        <div
          className="admin-modal-avatar"
          style={{ backgroundColor: obtenerColorAvatar(cliente.id) }}
        >
          {obtenerIniciales(cliente.nombre)}
        </div>

        <h2 className="admin-modal-nombre">{cliente.nombre}</h2>

        <div className="admin-modal-info">
          <p><strong>ID:</strong> {cliente.id}</p>
          <p><strong>Institución:</strong> {cliente.institucion}</p>
          <p><strong>Correo:</strong> {cliente.correo}</p>
          <p><strong>Teléfono:</strong> {cliente.telefono || '-'}</p>
          <p><strong>Rol:</strong> {cliente.rol}</p>
        </div>
      </div>
    </div>
  );
};

export default ModalDetalleCliente;
