import { useContext } from "react";
import { AuthContext } from "../Contexts/AuthContext";
import { Navigate, Outlet } from "react-router-dom";

const RutaPrivada = ({ rolPermitido }) => {
  const { usuario, rol, loading } = useContext(AuthContext);

  if (loading) return <p>Cargando...</p>;

  if (!usuario) return <Navigate to="/login" />;

  if (rolPermitido && rol !== rolPermitido) return <Navigate to="/unauthorized" />;

  return <Outlet />;
};

export default RutaPrivada;
