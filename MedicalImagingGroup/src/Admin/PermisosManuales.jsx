import React, { useEffect, useState } from 'react';
import './Admin.css';

const PermisosManuales = ({ usuario, onClose, onSave }) => {
  const [manuales, setManuales] = useState([]);
  const [seleccionados, setSeleccionados] = useState(usuario.manualesPermitidos || []);
  const [busqueda, setBusqueda] = useState('');

  useEffect(() => {
    const obtenerManualesYPermisos = async () => {
      try {
        const [manualesRes, permisosRes] = await Promise.all([
          fetch('http://localhost/mig/api/obtener-manuales.php'),
          fetch(`http://localhost/mig/api/manuales_por_usuario.php?id_usuario=${usuario.id}`)
        ]);

        const manualesData = await manualesRes.json();
        const permisosData = await permisosRes.json();

        setManuales(manualesData.data);
        setSeleccionados(permisosData.data.map(m => m.id));
      } catch (error) {
        console.error('Error al obtener manuales o permisos:', error);
      }
    };

    obtenerManualesYPermisos();
  }, [usuario.id]);

  const handleCheckboxChange = (idManual) => {
    setSeleccionados(prev =>
      prev.includes(idManual)
        ? prev.filter(id => id !== idManual)
        : [...prev, idManual]
    );
  };

  const handleGuardar = async () => {
    try {
      const res = await fetch('http://localhost/mig/api/actualizarPermisos.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          usuarioId: usuario.id,
          manualesPermitidos: seleccionados
        })
      });

      const data = await res.json();
      if (data.success) {
        onSave();
        onClose();
      } else {
        alert('Error: ' + data.message);
      }
    } catch (error) {
      console.error('Error al actualizar permisos:', error);
    }
  };

  const filtrados = manuales.filter(manual =>
    manual.titulo.toLowerCase().includes(busqueda.toLowerCase())
  );

  return (
    <div className="permisos-modal-overlay">
      <div className="permisos-modal-contenido">
        <h3>Editar permisos de manuales</h3>

        <input
          type="text"
          placeholder="Buscar manual..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          className="buscador-manuales-permisos"
        />

        <div className="permisos-lista-manuales-scroll">
          {filtrados.map((manual) => (
            <label key={manual.id} className="permisos-checkbox-manual">
              <input
                type="checkbox"
                checked={seleccionados.includes(manual.id)}
                onChange={() => handleCheckboxChange(manual.id)}
              />
              <span className="titulo-manual">{manual.titulo}</span>
            </label>
          ))}
        </div>

        <div className="permisos-botones">
          <button onClick={handleGuardar}>Guardar</button>
          <button onClick={onClose}>Cancelar</button>
        </div>
      </div>
    </div>
  );
};

export default PermisosManuales;
