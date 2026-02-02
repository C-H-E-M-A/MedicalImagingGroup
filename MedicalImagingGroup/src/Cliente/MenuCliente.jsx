import React, { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../Contexts/AuthContext';
import { FaBook, FaSignOutAlt, FaHeadset } from 'react-icons/fa';
import Logo from '../Imagenes/Logotipos/Logo-MedicalImagingGroup.png';
import './Clientes.css';

const MenuCliente = () => {
  const { cerrarSesion, usuario } = useContext(AuthContext);
  const navigate = useNavigate();
  const [menuAbierto, setMenuAbierto] = useState(false);

  const handleLogout = () => {
    cerrarSesion();
    navigate('/login');
  };

  const cerrarMenuSiMovil = () => {
    if (window.innerWidth <= 768) {
      setMenuAbierto(false);
    }
  };

  const nombreUsuario = usuario?.nombre || 'Usuario';
  const iniciales = nombreUsuario
    .split(' ')
    .map(n => n[0].toUpperCase())
    .join('')
    .slice(0, 2);

  return (
    <div className="menu-container">
      {/* Botón hamburguesa visible solo en móviles */}
      <button className="hamburger-cliente" onClick={() => setMenuAbierto(!menuAbierto)}>
        ☰
      </button>

      <div className={`menu-container-cliente ${menuAbierto ? 'open' : ''}`}>
        <div className="menu-logo">
          <img src={Logo} alt="Logo Medical Imaging Group" />
        </div>

        <h2 className="menu-title">Panel Cliente</h2>

        <div className="menu-user-info">
          <div className="menu-avatar">{iniciales}</div>
          <p className="menu-username">{nombreUsuario.toLowerCase()}</p>
        </div>

        <hr className="menu-separator" />

        <ul className="menu-links">
          <li>
            <Link to="/cliente/manualescliente" onClick={cerrarMenuSiMovil}>
              <FaBook className="menu-icon" />
              Manuales
            </Link>
          </li>
          <li>
            <button className="logout-button" onClick={() => { handleLogout(); cerrarMenuSiMovil(); }}>
              <FaSignOutAlt className="menu-icon" />
              Cerrar sesión
            </button>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default MenuCliente;
