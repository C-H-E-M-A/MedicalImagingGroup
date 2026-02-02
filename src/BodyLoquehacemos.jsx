import React, { useState } from 'react';
import './App.css';

import Mantenimientodeequipos from "./Imagenes/Servicios/Servicio-Mantenimiento-De-Equipos.png";
import Reparaciondeequipos from "./Imagenes/Servicios/Servicio-Reparacion-Equipos.png";
import Ventasuministros from "./Imagenes/Servicios/Servicio-Venta-De-Suministros.png";
import Rentadeequipos from "./Imagenes/Servicios/Servicio-Renta-De-Equipos.png";
import Capacitaciones from "./Imagenes/Servicios/Servicio-Capacitaciones.png";

const servicios = [
  {
    id: 'mantenimiento',
    boton: 'Mantenimiento',
    titulo: 'Servicio de mantenimiento a equipo médico de imagen',
    descripcion: 'Brindamos mantenimiento preventivo a equipo médico',
    imagen: Mantenimientodeequipos,
  },
  {
    id: 'reparacion',
    boton: 'Reparación',
    titulo: 'Servicio de reparación a equipo médico',
    descripcion: `Contamos con un laboratorio con equipos de medición, maquinaria, herramientas y materiales para realizar mantenimientos correctivos y/o ajustes al equipo de imagenología médica`,
    imagen: Reparaciondeequipos,
  },
  {
    id: 'venta',
    boton: 'Suministros y Refacciones',
    titulo: 'Venta de suministros y refacciones para equipo médico',
    descripcion: `Ofrecemos venta de accesorios, consumibles y refacciones necesarias para el correcto funcionamiento de equipo médico.`,
    imagen: Ventasuministros,
  },
  {
    id: 'renta',
    boton: 'Renta de equipos',
    titulo: 'Renta de equipo médico',
    descripcion: `Contamos con equipo médico de imagen para su renta a unidades médicas o profesionales de la salud que lo requieran ajustándonos a los periodos de tiempo que nuestros clientes requieran y ofreciendo la certeza de que cuentan con equipo de calidad y en condiciones óptimas para su uso.`,
    imagen: Rentadeequipos,
  },
  {
    id: 'capacitacion',
    boton: 'Capacitación',
    titulo: 'Capacitación',
    descripcion: 'Podemos capacitar a sus departamentos de ingeniería biomédica o mantenimiento para que el hospital sea autosuficiente en casos de emergencia.',
    imagen: Capacitaciones,
  }
];

export default function BodyLoquehacemos() {
  const [servicioActivo, setServicioActivo] = useState(servicios[0]);

  return (
    <div className='Conteiner-Loquehacemos'>
      <div className='Conteiner-Titulo'>
        <h1 className='Titulo-Servicios'>Servicios</h1>
      </div>

      <div className='Botones-Servicios'>
        {servicios.map(servicio => (
          <button
            key={servicio.id}
            onClick={() => setServicioActivo(servicio)}
            className={`Boton-Servicio ${servicioActivo.id === servicio.id ? 'activo' : ''}`}
          >
            {servicio.boton}
          </button>
        ))}
      </div>

      <div className='Servicio-Detalle fila'>
        {servicioActivo.imagen && (
          <div className='Imagen-Servicio'>
            <img className='Imagenes-serv' src={servicioActivo.imagen} alt={servicioActivo.titulo} />
          </div>
        )}
        <div className='Texto-Servicio'>
          <h2>{servicioActivo.titulo}</h2>
          <p>{servicioActivo.descripcion}</p>
        </div>
      </div>

      <div className='Beneficios-MIG fila'>
        <div className='Subseccion'>
          <h3>Beneficios</h3>
          <p>Contamos con un equipo altamente capacitado, infraestructura moderna y procesos certificados que garantizan la calidad de nuestros servicios y la seguridad de sus equipos médicos.</p>
        </div>

        <div className='Subseccion'>
          <h3>Ventajas</h3>
          <p>Ofrecemos tiempos de respuesta rápidos, atención personalizada, productos y refacciones originales, además de flexibilidad en nuestros planes de renta y mantenimiento.</p>
        </div>
      </div>
    </div>
  );
}
