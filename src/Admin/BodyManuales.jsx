import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../Contexts/AuthContext';
import { FaFilePdf, FaEye, FaDownload, FaPlus } from 'react-icons/fa';
import RegistroManual from './RegistroManual';
import './Admin.css';

const BodyManuales = () => {
  const { usuario } = useContext(AuthContext);
  const [manuales, setManuales] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [busqueda, setBusqueda] = useState('');
  const [mostrarRegistro, setMostrarRegistro] = useState(false);

  useEffect(() => {
    const idUsuario = usuario?.id || usuario?.id_usuario;

    if (!idUsuario) {
      console.error("No se encontró idUsuario");
      setCargando(false);
      return;
    }

    const obtenerManuales = async () => {
      try {
        const res = await fetch(`http://localhost/mig/api/manuales_por_usuario.php?id_usuario=${idUsuario}`);
        const data = await res.json();
        setManuales(data.data || data || []);
      } catch (error) {
        console.error("Error al obtener manuales:", error);
      } finally {
        setCargando(false);
      }
    };

    obtenerManuales();
  }, [usuario]);

  const filtrados = manuales.filter(manual =>
    manual.titulo?.toLowerCase().includes(busqueda.toLowerCase()) ||
    manual.descripcion?.toLowerCase().includes(busqueda.toLowerCase())
  );

  return (
    <div className="admin-manuales-wrapper">
      <h2 className="admin-titulo-manuales">Manuales Disponibles</h2>

      <div className="admin-acciones-manuales">
        <input
          type="text"
          placeholder="Buscar manual..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          className="admin-buscador-manuales"
        />
        <button
          className="admin-btn-agregar-manual"
          onClick={() => setMostrarRegistro(true)}
        >
          <FaPlus /> Agregar Manual
        </button>
      </div>

      {cargando ? (
        <p>Cargando manuales...</p>
      ) : (
        <div className="admin-manuales-grid">
          {filtrados.length === 0 ? (
            <p>No tienes manuales disponibles.</p>
          ) : (
            filtrados.map(manual => (
              <div key={manual.id} className="admin-manual-card">
                <FaFilePdf className="admin-pdf-icon" size={48} />
                <h4>{manual.titulo}</h4>
                <p>{manual.descripcion || 'Sin descripción disponible.'}</p>
                <div className="admin-botones-manual">
                  <a
                    href={manual.archivo_Url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="admin-btn-ver-manual"
                  >
                    <FaEye /> Ver
                  </a>
                  <a
                    href={manual.archivo_Url}
                    download
                    className="admin-btn-descargar-manual"
                  >
                    <FaDownload /> Descargar
                  </a>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {mostrarRegistro && (
        <RegistroManual onClose={() => setMostrarRegistro(false)} />
      )}
    </div>
  );
};

export default BodyManuales;
