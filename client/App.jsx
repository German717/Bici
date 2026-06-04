import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './views/Home';
import Login from './views/Login';
import Register from './views/Register';
import Admin from './views/Admin';
import ProtectedRoute from './components/ProtectedRoute'; 
import { CartProvider } from './context/CartContext'; // 1. Importamos el proveedor del carrito
import './css/App.css'; 

function App() {
  const estaLogueado = !!localStorage.getItem('token');

  const cerrarSesion = () => {
    localStorage.removeItem('token');
    window.location.reload(); 
  };

  return (
    // 2. Envolvemos todo el Router con el CartProvider
    <CartProvider>
      <Router>
        <div className="contenedor-principal">
          <header className="encabezado">
            <div className="encabezado-superior">
              <h1 className="titulo-local">Bicicletas India</h1>
              <nav className="navegacion">
                <Link to="/">Inicio</Link>
                
                {/* 3. Agregamos el link visual al carrito */}
                <Link to="/carrito">🛒 Carrito</Link> 
                
                {/* Ocultamos el link de Admin si no está logueado */}
                {estaLogueado && <Link to="/admin">Panel de Control</Link>}
                
                {!estaLogueado ? (
                  <>
                    <Link to="/login">Ingresar</Link>
                    <Link to="/register">Registrarse</Link>
                  </>
                ) : (
                  <button onClick={cerrarSesion} className="btn-salir">Cerrar Sesión</button>
                )}
              </nav>
            </div>
            <h2 className="lema">Movete en bici</h2>
          </header>

          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            
            {/* Envolvemos la ruta de Admin con el ProtectedRoute */}
            <Route path="/admin" element={
              <ProtectedRoute>
                <Admin />
              </ProtectedRoute>
            } />
          </Routes>

          <footer className="pie-pagina">
            <p>&copy; 2026 Bicicletas India. Todos los derechos reservados.</p>
          </footer>
        </div>
      </Router>
    </CartProvider>
  );
}

export default App;