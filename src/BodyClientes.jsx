import React, { useState, useEffect } from 'react';
import './App.css';


import { FaStar } from 'react-icons/fa';

export default function BodyClientes() {
  const [nombre, setNombre] = useState('');
  const [correo, setCorreo] = useState('');
  const [comentario, setComentario] = useState('');
  const [calificacion, setCalificacion] = useState(0);
  const [hover, setHover] = useState(0);
  const [enviado, setEnviado] = useState(false);

  const [listaComentarios, setListaComentarios] = useState([]);

  useEffect(() => {
    const obtenerComentarios = async () => {
      try {
        const res = await fetch('http://localhost/mig/api/obtenerComentarios.php');
        const data = await res.json();

        if (Array.isArray(data.comentarios)) {
          setListaComentarios(data.comentarios);
        } else {
          console.error('Los comentarios no son un arreglo:', data);
          setListaComentarios([]);
        }
      } catch (error) {
        console.error('Error al obtener comentarios:', error);
      }
    };

    obtenerComentarios();
  }, [enviado]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch('http://localhost/mig/api/guardarComentario.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nombre, correo, comentario, calificacion })
      });

      const data = await res.json();

      if (data.success) {
        setEnviado(true);
        setNombre('');
        setCorreo('');
        setComentario('');
        setCalificacion(0);
        setHover(0);
        setTimeout(() => setEnviado(false), 3000);
      } else {
        alert('Error: ' + data.message);
      }
    } catch (error) {
      console.error('Error al enviar comentario:', error);
      alert('Error de red');
    }
  };

  const obtenerIniciales = (nombre) => {
    if (!nombre) return '';
    return nombre.split(' ').map(p => p[0]).join('').toUpperCase();
  };

  const coloresAvatar = ['#00c853', '#0288d1', '#ff7043', '#ab47bc', '#fbc02d', '#8d6e63'];
  const obtenerColorAvatar = (nombre) => {
    const hash = nombre.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    return coloresAvatar[hash % coloresAvatar.length];
  };

  return (
    <div className='Conteiner-Clientes'>
      <div className='Conteiner-Titulo-Clientes'>
        <h1 className='Titulo-Nuestros-Clientes'>Nuestros Clientes</h1>
      </div>



      <div style={{ marginTop: '80px' }}></div>

      <div className="Conteiner-Resenas">
        <h2 className="Titulo-Resenas">Reseñas de nuestros clientes</h2>

        {listaComentarios.map((resena) => (
          <div className="Resena-Card" key={resena.id}>
            <div
              className="Cliente-Foto"
              style={{
                width: '80px',
                height: '80px',
                borderRadius: '50%',
                backgroundColor: obtenerColorAvatar(resena.nombre),
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#fff',
                fontWeight: 'bold',
                fontSize: '1.2rem'
              }}
            >
              {obtenerIniciales(resena.nombre)}
            </div>

            <div className="Cliente-Contenido">
              <small style={{ color: '#aaa', fontSize: '0.8rem', display: 'block' }}>
                {new Date(resena.fecha).toLocaleDateString('es-MX', {
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric'
                })}
              </small>
              <h3>{resena.nombre}</h3>
              <small style={{ color: '#888' }}>{resena.correo}</small>
              <div className="Estrellas">
                {'★'.repeat(resena.calificacion)}
                {'☆'.repeat(5 - resena.calificacion)}
              </div>
              <p>{resena.comentario}</p>
            </div>
          </div>
        ))}

        <div className="resena-form-container" style={{ marginTop: '60px' }}>
          <h2 className="titulo-form-resena">Comenta tu Experiencia</h2>
          {enviado ? (
            <p className="resena-gracias">¡Gracias por tu comentario!</p>
          ) : (
            <form onSubmit={handleSubmit} className="resena-form">
              <div className="estrellas">
                {[...Array(5)].map((_, index) => {
                  const rating = index + 1;
                  return (
                    <label key={index}>
                      <input
                        type="radio"
                        name="calificacion"
                        value={rating}
                        onClick={() => setCalificacion(rating)}
                        style={{ display: 'none' }}
                      />
                      <FaStar
                        className="estrella"
                        size={28}
                        color={rating <= (hover || calificacion) ? '#ffc107' : '#555'}
                        onMouseEnter={() => setHover(rating)}
                        onMouseLeave={() => setHover(0)}
                      />
                    </label>
                  );
                })}
              </div>

              <input
                type="text"
                placeholder="Nombre"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                required
              />

              <input
                type="email"
                placeholder="Correo electrónico"
                value={correo}
                onChange={(e) => setCorreo(e.target.value)}
                required
              />

              <textarea
                placeholder="Escribe tu comentario..."
                value={comentario}
                onChange={(e) => setComentario(e.target.value)}
                required
              ></textarea>

              <button type="submit">Enviar</button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
