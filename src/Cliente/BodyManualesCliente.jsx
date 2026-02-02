import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../Contexts/AuthContext';
import { FaFilePdf, FaEye, FaDownload } from 'react-icons/fa';
import './Clientes.css';

const BodyManualesCliente = () => {
  const { usuario } = useContext(AuthContext);
  const [manuales, setManuales] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [busqueda, setBusqueda] = useState('');

  useEffect(() => {
    const idUsuario = usuario?.id || usuario?.id_usuario;

    if (!idUsuario) {
      console.error("No se encontró el ID del usuario");
      setCargando(false);
      return;
    }

    const obtenerManuales = async () => {
      try {
        const respuesta = await fetch(`http://localhost/mig/api/manuales_por_usuario.php?id_usuario=${idUsuario}`);
        const datos = await respuesta.json();
        setManuales(datos.data || []);
      } catch (error) {
        console.error('Error al obtener manuales:', error);
      } finally {
        setCargando(false);
      }
    };

    obtenerManuales();
  }, [usuario]);

  const filtrados = manuales.filter(manual =>
    (manual.titulo?.toLowerCase().includes(busqueda.toLowerCase()) ||
     manual.descripcion?.toLowerCase().includes(busqueda.toLowerCase()))
  );

  return (
    <div className="manuales-wrapper">
      <h2 className="titulo-gestion-manuales">Manuales Disponibles</h2>

      <div className="acciones-manuales">
        <input
          type="text"
          placeholder="Buscar manual..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          className="buscador-manuales"
        />
      </div>

      {cargando ? (
        <p>Cargando manuales...</p>
      ) : (
        <div className="manuales-grid">
          {filtrados.length === 0 ? (
            <p>No tienes manuales disponibles.</p>
          ) : (
            filtrados.map(manual => (
              <div key={manual.id} className="manual-card">
                <FaFilePdf className="pdf-icon" />
                <h4>{manual.titulo}</h4>
                <p>{manual.descripcion || 'Sin descripción disponible.'}</p>
                <div className="botones-manual">
                  <a
                    href={manual.archivo_Url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-ver-manual"
                  >
                    <FaEye /> Ver
                  </a>
                  <a
                    href={manual.archivo_Url}
                    download
                    className="btn-descargar-manual"
                  >
                    <FaDownload /> Descargar
                  </a>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};

export default BodyManualesCliente;
