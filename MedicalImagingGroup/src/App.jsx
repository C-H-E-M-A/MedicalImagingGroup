import React from 'react';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import './App.css';

import RutaPrivada from './components/RutaPrivada';
import Unauthorized from './components/Unauthorized';


import Index from './Index';
import Nosotros from './Nosotros';
import LoQueHacemos from './LoQueHacemos';
import Modalidades from './Modalidades';
import Clientes from './Clientes';
import Noticias from './Noticias';
import Contactos from './Contactos';
import Login from './Login';
import AppAdmin from './Admin/AppAdmin';
import AppCliente from './Cliente/AppCliente';


function App() {

  return (
    <Router>
      <Routes>

        {/* Rutas públicas */}
        <Route path="/" element={<Index />} />
        <Route path="/nosotros" element={<Nosotros />} />
        <Route path="/loquehacemos" element={<LoQueHacemos />} />
        <Route path="/modalidades" element={<Modalidades />} />
        <Route path="/clientes" element={<Clientes />} />
        <Route path="/noticias" element={<Noticias />} />
        <Route path="/login" element={<Login />} />
        <Route path="/unauthorized" element={<Unauthorized />} />

        {/* Rutas protegidas ADMIN */}
        <Route element={<RutaPrivada rolPermitido="admin" />}>
          <Route path="/admin/*" element={<AppAdmin />} />
        </Route>

        {/* Rutas protegidas CLIENTE */}
        <Route element={<RutaPrivada rolPermitido="cliente" />}>
          <Route path="/cliente/*" element={<AppCliente />} />
        </Route>

      </Routes>

    </Router>

  )
}

export default App
