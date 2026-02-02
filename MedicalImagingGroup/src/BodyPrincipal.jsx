import React from 'react';
import './App.css';

export default function BodyPrincipal() {
  return (
    <>
      <div className='main-hero'>
        <div className='hero-content'>
          <h1 className='hero-title'>
            <span className='title-gradient'>Medical Imaging Group</span>
          </h1>
          <div className='hero-text'>
            <p className='hero-tagline'>Hacemos de nuestros clientes nuestra mejor carta de presentación</p>
            <p className='hero-author'>HERBERT BRAVO</p>
          </div>
        </div>
      </div>



      <div className="services-wrapper">
        <h2>Nos especializamos en:</h2>
      
      <div className="services-section">



        {/* Sección Molecular */}
        <div className="service-card molecular">

          <h2 className="service-title">Imagen molecular</h2>
          <h3 className="service-subtitle">PET, PET-CT, PET-MR</h3>
          <div className="service-divider"></div>
          <p className="service-description">
            Somos especialistas en esta rama de la imagen, conocemos las tecnologías anteriores
            y actuales de centellografía y el manejo de un departamento que maneja isótopo radioactivo.
          </p>
        </div>

        {/* Sección Tomografía */}
        <div className="service-card tomography">

          <h2 className="service-title">Tomografía</h2>
          <h3 className="service-subtitle">Desde 1 hasta 128 cortes</h3>
          <div className="service-divider"></div>
          <p className="service-description">
            Especialistas en tomógrafos Siemens desde uno hasta 256 cortes.
            Disponibilidad de partes y tubos de RX.
          </p>
        </div>

        {/* Sección Radiología */}
        <div className="service-card radiology">

          <h2 className="service-title">Radiología</h2>
          <h3 className="service-subtitle">RX simples, Fluoroscopía y Hemodinamia</h3>
          <div className="service-divider"></div>
          <p className="service-description">
            Los equipos de RX están en todas las poblaciones. Damos servicio a equipos
            simples y de fluoroscopía digital haciendo calibración y ajustes de calidad
            de imagen con medidores calibrados y certificados.
          </p>
        </div>
      </div>
      </div>
    </>
  )
}
