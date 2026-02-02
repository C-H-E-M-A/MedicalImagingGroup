import React, { useState } from 'react';
import './App.css';
import { useNavigate } from 'react-router-dom';
import LogoIMG from './Imagenes/Logotipos/Logo-MedicalImagingGroup.png';

const BodyLogin = () => {
  const [correo, setCorreo] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!correo || !password) {
      setError('Por favor completa todos los campos.');
      return;
    }

    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/login.php`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ correo, password })
      });

      const data = await response.json();

      if (data.status === 'ok') {
        const rol = data.usuario.rol;

        // Guardar usuario en localStorage (opcional)
        localStorage.setItem('usuario', JSON.stringify(data.usuario));

        // Redirigir por rol
        if (rol === 'admin') {
          navigate('/Admin');
        } else if (rol === 'cliente') {
          navigate('/Cliente');
        } else {
          setError('Rol no reconocido.');
        }
      } else {
        setError(data.message || 'Credenciales incorrectas');
      }
    } catch (err) {
      console.error(err);
      setError('Error al conectar con el servidor.');
    }
  };

  return (
    <div className="Conteiner-Login">
      <div className="LoginCard">
        <img src={LogoIMG} alt="Logo MIG" className="LoginLogo" />
        <h2 className="LoginTitulo">Iniciar Sesión</h2>
        <form onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Correo electrónico"
            className="LoginInput"
            value={correo}
            onChange={(e) => setCorreo(e.target.value)}
          />
          <input
            type="password"
            placeholder="Contraseña"
            className="LoginInput"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          {error && <p className="LoginError">⚠ {error}</p>}
          <button type="submit" className="LoginBoton">Iniciar Sesión</button>
        </form>
      </div>
    </div>
  );
};

export default BodyLogin;
