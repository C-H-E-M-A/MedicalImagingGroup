import React, { useState } from 'react';
import './App.css';
import logo from './Imagenes/Logotipos/Logo-Secundario-MedicalImagingGroup.png';
import { Link } from 'react-router-dom';
import { FaBars, FaTimes, FaUserCircle } from 'react-icons/fa';
import { FaUser } from 'react-icons/fa';

function Encabezado() {
  const [menuAbierto, setMenuAbierto] = useState(false);

  const toggleMenu = () => {
    setMenuAbierto(!menuAbierto);
  };

  return (
    <div className='Conteiner-Navegacion'>
      <div className='Conteiner-logo'>
        <img className='logomedical' src={logo} alt='Logo-Medical-ImagingGroup' />
      </div>

      <button className='menu-toggle' onClick={toggleMenu}>
        {menuAbierto ? <FaTimes /> : <FaBars />}
      </button>

      <div className={`Conteiner-Links ${menuAbierto ? 'activo' : ''}`}>
        <nav>
          <ul>
            <li><Link to="/" onClick={() => setMenuAbierto(false)}>Inicio</Link></li>
            <li><Link to="/nosotros" onClick={() => setMenuAbierto(false)}>Nosotros</Link></li>
            <li><Link to="/loquehacemos" onClick={() => setMenuAbierto(false)}>Lo que hacemos</Link></li>
            <li><Link to="/modalidades" onClick={() => setMenuAbierto(false)}>Modalidades</Link></li>
            <li><Link to="/clientes" onClick={() => setMenuAbierto(false)}>Clientes</Link></li>
            <li><Link to="/noticias" onClick={() => setMenuAbierto(false)}>Noticias</Link></li>
            <li><Link to="/contactos" onClick={() => setMenuAbierto(false)}>Contactos</Link></li>

            {/* Botón de login pegado al menú */}
            <li>
              <Link to="/login" className="btn-acceder" onClick={() => setMenuAbierto(false)}>
                <FaUser className="icono-login" /> Acceder 
              </Link>
            </li>

          </ul>
        </nav>
      </div>

    </div>
  );
}

export default Encabezado;
