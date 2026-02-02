import React from 'react'
import MenuCliente from './MenuCliente';
import BodyManualesCliente from './BodyManualesCliente';
import './Clientes.css';

const IndexCliente = () => {
  return (
    <div className="layout-admin">
      <MenuCliente />
      <div className="principal-clientes">
        <BodyManualesCliente/>
      </div>
    </div>
  )
}

export default IndexCliente
