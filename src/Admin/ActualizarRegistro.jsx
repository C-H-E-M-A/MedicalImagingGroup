import React, { useState } from 'react';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import Logo from '../Imagenes/Logotipos/Logo-MedicalImagingGroup.png';
import './Admin.css';
import { API_URL } from '../config';

const ActualizarRegistro = ({ usuario, onClose, onGuardado }) => {
  const [formData, setFormData] = useState({
    id: usuario.id || '',
    nombre: usuario.nombre || '',
    institucion: usuario.institucion || '',
    correo: usuario.correo || '',
    telefono: usuario.telefono || '',
    rol: usuario.rol || '',
    password: ''
  });

  const [mostrarPassword, setMostrarPassword] = useState(false);
  const [mostrarCampoPassword, setMostrarCampoPassword] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(`${API_URL}/editar-usuario.php`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const result = await response.json();
      if (result.success) {
        alert('Usuario actualizado correctamente');
        onGuardado();
      } else {
        alert(result.error || 'Error al actualizar');
      }
    } catch (error) {
      console.error('Error en la actualización:', error);
      alert('Error de red al actualizar usuario');
    }
  };

  return (
    <div className="actualizar-modal-overlay">
      <div className="actualizar-modal-contenido">
        <button className="actualizar-cerrar-modal" onClick={onClose}>✖</button>
        <img src={Logo} alt="Logo" />
        <h3>Actualizar Usuario</h3>
        <form onSubmit={handleSubmit}>
          <input name="nombre" value={formData.nombre} onChange={handleChange} placeholder="Nombre" />
          <input name="institucion" value={formData.institucion} onChange={handleChange} placeholder="Institución" />
          <input name="correo" value={formData.correo} onChange={handleChange} placeholder="Correo" type="email" />
          <input name="telefono" value={formData.telefono} onChange={handleChange} placeholder="Teléfono" type="tel" />
          <select name="rol" value={formData.rol} onChange={handleChange}>
            <option value="admin">Admin</option>
            <option value="cliente">Cliente</option>
          </select>

          {/* Mostrar/ocultar campo de contraseña */}
          {!mostrarCampoPassword && (
            <button
              type="button"
              onClick={() => setMostrarCampoPassword(true)}
              className="btn-mostrar-campo-password"
            >
              Cambiar contraseña
            </button>
          )}

          {mostrarCampoPassword && (
            <div className="campo-password-con-toggle">
              <input
                type={mostrarPassword ? "text" : "password"}
                name="password"
                placeholder="Nueva contraseña"
                value={formData.password}
                onChange={handleChange}
              />
              <button
                type="button"
                onClick={() => setMostrarPassword(!mostrarPassword)}
                className="toggle-password-btn"
              >
                {mostrarPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
          )}

          <button type="submit">Guardar cambios</button>
        </form>
      </div>
    </div>
  );
};

export default ActualizarRegistro;
