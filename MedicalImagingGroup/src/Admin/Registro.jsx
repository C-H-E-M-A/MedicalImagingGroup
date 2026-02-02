import React, { useState } from 'react';
import Logo from '../Imagenes/Logotipos/Logo-MedicalImagingGroup.png';
import './Admin.css';
import { API_URL } from '../config';

const Registro = ({ onClose, onGuardado }) => {
  const [formData, setFormData] = useState({
    nombre: '',
    institucion: '',
    correo: '',
    telefono: '',
    password: '',
    rol: 'cliente'
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(`${API_URL}/agregar-usuario.php`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (data.success) {
        alert('Usuario registrado exitosamente');
        onGuardado();
      } else {
        alert(data.error || 'Error al registrar usuario');
      }
    } catch (error) {
      console.error('Error al enviar:', error);
      alert('Error de red al registrar usuario');
    }
  };

  return (
    <div className="registro-modal-overlay">
      <div className="registro-modal-contenido">
        <button className="registro-cerrar-modal" onClick={onClose}>✖</button>
        <img src={Logo} alt="Logo" />
        <h3>Registrar Usuario</h3>
        <form onSubmit={handleSubmit}>
          <input
            name="nombre"
            placeholder="Nombre"
            value={formData.nombre}
            onChange={handleChange}
          />
          <input
            name="institucion"
            placeholder="Institución"
            value={formData.institucion}
            onChange={handleChange}
          />
          <input
            name="correo"
            type="email"
            placeholder="Correo"
            value={formData.correo}
            onChange={handleChange}
          />
          <input
            name="telefono"
            type="tel"
            placeholder="Número Telefónico"
            value={formData.telefono}
            onChange={handleChange}
          />
          <input
            name="password"
            type="password"
            placeholder="Contraseña"
            value={formData.password}
            onChange={handleChange}
          />
          <select
            name="rol"
            value={formData.rol}
            onChange={handleChange}
          >
            <option value="admin">admin</option>
            <option value="cliente">cliente</option>
          </select>
          <button type="submit">Registrar</button>
        </form>
      </div>
    </div>
  );
};

export default Registro;
