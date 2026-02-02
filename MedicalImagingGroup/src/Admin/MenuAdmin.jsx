import React, { useState, useContext } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../Contexts/AuthContext';
import { FaUsers, FaComments, FaBook, FaSignOutAlt } from 'react-icons/fa';
import Logo from '../Imagenes/Logotipos/Logo-MedicalImagingGroup.png';
import './Admin.css';

const MenuAdmin = () => {
  const { cerrarSesion, usuario } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();
  const [menuAbierto, setMenuAbierto] = useState(false);

  const handleLogout = () => {
    cerrarSesion();
    navigate('./Login.jsx');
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
    <div className="admin-panel">



      {/* Menú lateral */}
      <button className="hamburger" onClick={() => setMenuAbierto(!menuAbierto)}>
        ☰
      </button>
      <div className={`admin-menu ${menuAbierto ? 'open' : ''}`} id="adminMenu">
        <div>
          <div className="admin-menu-logo">
            <img src={Logo} alt="Logo-Medical-Imaging-Group" />
          </div>

          <h2 className="admin-menu-title">Panel Admin</h2>

          <div className="admin-menu-user-info">
            <div className="admin-menu-avatar">{iniciales}</div>
            <p className="admin-menu-username">{nombreUsuario.toLowerCase()}</p>
          </div>

          <hr className="admin-menu-separator" />

          <ul className="admin-menu-links">
            <li>
              <Link to="/admin/clientesadmin" onClick={cerrarMenuSiMovil}>
                <FaUsers className="admin-menu-icon" /> Gestión de Clientes
              </Link>
            </li>
            <li>
              <Link to="/admin/comentarios" onClick={cerrarMenuSiMovil}>
                <FaComments className="admin-menu-icon" /> Comentarios
              </Link>
            </li>
            <li>
              <Link to="/admin/manuales" onClick={cerrarMenuSiMovil}>
                <FaBook className="admin-menu-icon" /> Manuales
              </Link>
            </li>
          </ul>
        </div>

        <button className="admin-logout-button" onClick={() => { handleLogout(); cerrarMenuSiMovil(); }}>
          <FaSignOutAlt className="admin-menu-icon" /> Cerrar sesión
        </button>
      </div>
    </div>
  );
};

export default MenuAdmin;
