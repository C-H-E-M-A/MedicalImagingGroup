import React from 'react';

const Unauthorized = () => {
  return (
    <div style={{ padding: '2rem', color: 'red' }}>
      <h1>Acceso denegado</h1>
      <p>No tienes permiso para acceder a esta página.</p>
    </div>
  );
};

export default Unauthorized;
