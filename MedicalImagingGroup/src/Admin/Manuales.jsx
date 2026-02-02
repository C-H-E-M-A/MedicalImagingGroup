import React from 'react'
import BodyManuales from './BodyManuales';
import MenuAdmin from './MenuAdmin';

import './Admin.css';

const Manuales = () => {
  return (
    <div className="admin-layout">
      <MenuAdmin />
      <div className="admin-contenido-principal">
        <BodyManuales/>
      </div>
    </div>
  )
}

export default Manuales
