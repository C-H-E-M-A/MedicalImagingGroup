import React from 'react'
import MenuAdmin from './MenuAdmin'
import BodyComentarios from './BodyComentarios';
import './Admin.css';

const Comentarios = () => {
  return (
    <div className="admin-layout">
      <MenuAdmin />
      <div className="admin-contenido-principal">
        <BodyComentarios/>
      </div>
    </div>
  )
}

export default Comentarios
