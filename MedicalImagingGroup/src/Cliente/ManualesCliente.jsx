import React from 'react';
import MenuCliente from './MenuCliente';
import BodyManualesCliente from './BodyManualesCliente';
import './Clientes.css';

const ManualesCliente = () => {
  return (
    <div className="layout-cliente">
      <div className="menu-container">
        <MenuCliente />
      </div>
      <div className="principal-clientes">
        <BodyManualesCliente />
      </div>
    </div>
  );
};


export default ManualesCliente;
