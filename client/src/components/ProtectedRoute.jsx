import React from 'react';
import { Navigate } from 'react-router-dom';

function ProtectedRoute({ children }) {
  // Buscamos si existe la "llave" de sesión en el navegador
  const token = localStorage.getItem('token');
  
  // Si no hay llave, te redirige automáticamente a la pantalla de Login
  if (!token) {
    return <Navigate to="/login" replace />;
  }
  
  // Si está todo bien, renderiza la vista que estabas intentando ver
  return children;
}

export default ProtectedRoute;