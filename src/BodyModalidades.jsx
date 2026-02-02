import React, { useState } from 'react';
import './App.css';


import Ultrasonido from './Imagenes/Modalidades/Modalidad-Ultrasonido.jpg';
import RayosX from './Imagenes/Modalidades/Modalidad-RayosX.png';
import ArcoC from './Imagenes//Modalidades/Modalidad-ArcoEnC.jpg';
import Mastografia from './Imagenes/Modalidades/Modalidad-Mastografia.jpg';
import Angiografia from './Imagenes/Modalidades/Modalidad-Angiografia.jpg';
import ResonanciaMagnetica from './Imagenes/Modalidades/Madalidad-Resonancia-Magnetica.jpg';
import MedicinaNuclear from './Imagenes/Modalidades/Modalidad-Medicina-Nuclear.jpg';
import TomografiaComputarizada from './Imagenes/Modalidades/Modalidad-Tomografia-Computarizada.jpg';

const modalidades = [
  {
    titulo: 'Ultrasonido', 
    imagen: Ultrasonido
  },
  {
    titulo: 'Rayos X',
    imagen: RayosX
  },
  {
    titulo: 'Arco en C',    
    imagen: ArcoC
  },
  {
    titulo: 'Mastografía',
    imagen: Mastografia
  },
  {
    titulo: 'Angiografía',   
    imagen: Angiografia
  },
  {
    titulo: 'Resonancia Magnética',
    imagen: ResonanciaMagnetica
  },
  {
    titulo: 'Medicina Nuclear',    
    imagen: MedicinaNuclear
  },
  {
    titulo: 'Tomografía Computarizada',    
    imagen: TomografiaComputarizada
  }
];

export default function BodyModalidades() {
  const [modalidadActiva, setModalidadActiva] = useState(modalidades[0]);

  return (
    <div className='Conteiner-Modalidades'>
      <div className='Conteiner-Titulo-Modalidades'>
        <h1 className='Titulo-Modalidades'>Modalidades</h1>
      </div>
      <div className='Modalidades-Flex'>
        <div className='Botones-Modalidades'>
          {modalidades.map((mod, index) => (
            <button
              key={index}
              onClick={() => setModalidadActiva(mod)}
              className={`Boton-Modalidad ${modalidadActiva.titulo === mod.titulo ? 'activo' : ''}`}
            >
              {mod.titulo}
            </button>
          ))}
        </div>
        <div className='Detalle-Modalidad'>
          <h2 className='Titulo-Item'>{modalidadActiva.icono} {modalidadActiva.titulo}</h2>
          <img src={modalidadActiva.imagen} alt={modalidadActiva.titulo} className='Imagen-Modalidad' />
        </div>
      </div>
    </div>
  );
}