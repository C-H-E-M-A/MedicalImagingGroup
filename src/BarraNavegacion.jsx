import React from 'react';
import './BarraNavegacion.css'; 
import logo from './Imagenes/Logotipos/Logo-Secundario-MedicalImagingGroup.png';
import { Link } from 'react-router-dom';
import { FaHome } from 'react-icons/fa';

function BarraLogin() {
  return (
    <div className='barra-login'>
      <div className='logo-login'>
        <img src={logo} alt='Logo-Medical-ImagingGroup' className='imagen-logo' />
      </div>
      <div className='boton-inicio'>
        <Link to='/' className='btn-inicio'>
          <FaHome className='icono-inicio' /> Inicio
        </Link>
      </div>
    </div>
  );
}

export default BarraLogin;
