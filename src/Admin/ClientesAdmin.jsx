// src/Admin/ClientesAdmin.jsx
import React from 'react';
import MenuAdmin from './MenuAdmin';
import BodyClientesAdmin from './BodyClientesAdmin';
import './Admin.css';

const ClientesAdmin = () => {
  return (
    <div className="admin-layout">
      <MenuAdmin />
      <div className="admin-contenido-principal">
        <BodyClientesAdmin />
      </div>
    </div>
  );
};

export default ClientesAdmin;
