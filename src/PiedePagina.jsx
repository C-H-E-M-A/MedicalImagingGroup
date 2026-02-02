import React from 'react';
import './App.css';
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaWhatsapp } from 'react-icons/fa';

function PieDePagina() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h3 className="footer-title">Contáctanos</h3>
          <a
            href="https://api.whatsapp.com/send?phone=525543777757&text=Hola%2C%20estoy%20interesado%20en%20sus%20servicios.%20Vi%20su%20página%20web."
            target="_blank"
            rel="noopener noreferrer"
            className="social-icon"
          >
            <FaWhatsapp size={30} />
          </a>

          <p className="footer-text">Teléfono: +52 5543777757</p>
          <a
            href="mailto:contacto@medicalimaging.com.mx"
            target="_blank"
            rel="noopener noreferrer"
            className="social-icon"
          >
            <img
              src="https://ssl.gstatic.com/ui/v1/icons/mail/rfr/gmail.ico"
              alt="Gmail"
              style={{ width: '30px', height: '30px' }}
            />
          </a>
          <p className="footer-text">Email:  contacto@medicalimaging.com.mx</p>
        </div>

        <div className="footer-section">
          <h3 className="footer-title">Síguenos</h3>
          <div className="social-links">
            <a href="https://www.facebook.com/medicalimagingroupmx" target="_blank" rel="noopener noreferrer" className="social-icon"><FaFacebook size={30} /></a>
            <a href="https://www.instagram.com/medicalimagingroup.com.mx" target="_blank" rel="noopener noreferrer" className="social-icon"><FaInstagram size={30} /></a>
            <a href="https://www.linkedin.com/company/medical_imaging.com.mx/about/" target="_blank" rel="noopener noreferrer" className="social-icon"><FaLinkedin size={30} /></a>
          </div>
        </div>

        <div className="footer-section">
          <h3 className="footer-title">Nos Encontramos</h3>

          <p>
            📍{' '}
            <a
              href="https://www.google.com/maps/search/?api=1&query=Pensador+Mexicano+182+Venustiano+Carranza+15510+CDMX"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: 'inherit', textDecoration: 'none' }}
            >
              Norte 182 #250, int. 2, Colonia Pensador Mexicano, Delegación Venustiano Carranza,CDMX.
            </a>
          </p>


        </div>
      </div>

      <div className="footer-bottom">
        <p>Copyright &copy; 2025 Medical Imaging Group.</p>
      </div>
    </footer>
  );
}

export default PieDePagina;