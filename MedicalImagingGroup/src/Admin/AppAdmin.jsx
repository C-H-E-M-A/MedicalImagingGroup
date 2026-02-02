import React from 'react';
import { Routes, Route } from "react-router-dom";

import Registro from './Registro';
import Manuales from './Manuales';
import ClientesAdmin from './ClientesAdmin'; 
import Comentarios from './Comentarios';
import Login from '../Login';
import ActualizarRegistro from './ActualizarRegistro';

const AppAdmin = () => {
  return (
    <Routes>
      <Route path="/" element={<ClientesAdmin />} />
      <Route path="registro" element={<Registro />} />
      <Route path="clientesadmin" element={<ClientesAdmin />} />
      <Route path="manuales" element={<Manuales />} />
      <Route path="Comentarios" element={<Comentarios/>}/>
      <Route path="Login" element={<Login/>}/>
      <Route path="registro/:id" element={<ActualizarRegistro/>}/>
      

    </Routes>
  );
};

export default AppAdmin;
