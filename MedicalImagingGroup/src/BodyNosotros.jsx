import React, { useEffect } from 'react'
import AOS from 'aos'
import 'aos/dist/aos.css'
import './App.css'
import Imagen1 from "./Imagenes/Radiologia.png";
import Imagen2 from "./Imagenes/Tomografia.png";
import Imagen3 from "./Imagenes/PET.jpg";

export default function BodyNosotros() {
  useEffect(() => {
    AOS.init({ duration: 1000 });

    const barra = document.querySelector('.LineaTiempoBarra');
    const container = document.querySelector('.LineaTiempo');

    const handleScroll = () => {
      if (!barra || !container) return;

      const containerTop = container.offsetTop;
      const containerHeight = container.offsetHeight;
      const windowBottom = window.scrollY + window.innerHeight;

      const visibleHeight = windowBottom - containerTop;
      const porcentaje = Math.max(0, Math.min(1, visibleHeight / containerHeight));

      barra.style.height = `${porcentaje * 100}%`;
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="Conteiner-Nosotros">
      <div className="Conteiner-Titulo">
        <h1 className="Titulo" data-aos="fade-down">¿Quiénes somos?</h1>
      </div>

      <div className="IntroTarjetaCompleta" data-aos="fade-up">
        <div className="IntroColumnaTexto">
          <p>
            Somos un grupo de Ingenieros Biomédicos y electrónicos certificados en los
            principales centros de entrenamiento del mundo, con los estándares de las
            marcas más importantes en equipo de diagnóstico médico por imagen.
          </p>
        </div>
        <div className="IntroColumnaCarrusel">
          <img src={Imagen1} alt="Radiología" />
          <img src={Imagen2} alt="Tomografía" />
          <img src={Imagen3} alt="PET" />
        </div>
      </div>

      <div className="MisionVisionRow" data-aos="fade-up">
        <div className="CardMV mision">
          <h3>Misión</h3>
          <p>
            Asegurar el funcionamiento continuo de los equipos de imagenología médica en los servicios de salud.
          </p>
        </div>
        <div className="CardMV vision">
          <h3>Visión</h3>
          <p>
            Ser la empresa más confiable de México en mantenimiento de tecnología de diagnóstico por imagen.
          </p>
        </div>
      </div>

      <div className="LineaTiempo">
        <div className="LineaTiempoBarra"></div>
        <h2 className="Titulo-Historia" data-aos="fade-up">Nuestra Historia</h2>

        <div className="LineaItem" data-aos="fade-up">
          <div className="historia-card">
            <p>
              Medical Imaging Group con razón social Imagenología Biomédica S.A. de C.V.,
              nace en el año 2019 formada por ex especialistas de las principales marcas de
              equipo de imagenología médica en el mundo, como son: SIEMENS, General Electric y Philips.
            </p>
          </div>
        </div>

        <div className="LineaItem" data-aos="fade-up">
          <div className="historia-card">
            <p>
              Su plantilla está formada por ingenieros biomédicos, ingenieros en electrónica y física médica,
              capacitados y certificados en los principales centros de entrenamiento de estas marcas
              alrededor del mundo, donde además de transmitir el conocimiento técnico se enseña
              la filosofía y cultura de trabajo del país de origen de la marca.
            </p>
          </div>
        </div>

        <div className="LineaItem" data-aos="fade-up">
          <div className="historia-card">
            <p>
              Su principal actividad comercial son los servicios de mantenimiento a equipo
              de imagenología médica como actividad más representativa, sin embargo, también realiza
              actividades como ventas, control de calidad de imagen, consultoría en instalaciones, cursos de
              aplicaciones y servicio de desinstalación y disposición final de equipos.
            </p>
          </div>
        </div>

        <div className="LineaItem" data-aos="fade-up">
          <div className="historia-card">
            <p>
              Está formada por una plantilla profesional de especialistas con más de 20 años de
              experiencia y certificados en los diferentes centros de entrenamiento en Alemania,
              USA, Francia, Holanda en las principales marcas de equipo de imagen a nivel mundial.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
