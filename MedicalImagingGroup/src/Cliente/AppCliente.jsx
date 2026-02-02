import React from 'react';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import IndexCliente from './IndexCliente';
import ManualesCliente from './ManualesCliente';


const AppUsuarios = () => {
  return (
    <div>
        <Routes>
        <Route path="/" element={<IndexCliente />} />
        <Route path="/manualescliente" element={<ManualesCliente />} />
        
        
       
      </Routes>
      
    </div>
  )
}

export default AppUsuarios
