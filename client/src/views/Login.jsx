import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../css/Login.css';

function Login() {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      
      const data = await response.json();
      
      if (response.ok) {
        // Guardamos el token de seguridad en el navegador
        localStorage.setItem('token', data.token);
        alert('¡Bienvenido de nuevo a Bicicletas India!');
        navigate('/'); // Redirige al catálogo principal
      } else {
        alert(`Error: ${data.error}`);
      }
    } catch (error) {
      console.error('Error al iniciar sesión:', error);
    }
  };

  return (
    <div className="contenedor-formulario">
      <h2>Iniciar Sesión</h2>
      <form onSubmit={handleSubmit}>
        <input 
          type="email" name="email" placeholder="Tu Correo Electrónico" 
          value={formData.email} onChange={handleChange} required 
        />
        <input 
          type="password" name="password" placeholder="Tu Contraseña" 
          value={formData.password} onChange={handleChange} required 
        />
        <button type="submit" className="btn-comprar">Ingresar</button>
      </form>
    </div>
  );
}

export default Login;