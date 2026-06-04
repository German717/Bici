import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../css/Register.css';


function Register() {
  const [formData, setFormData] = useState({ nombre: '', email: '', password: '' });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:5000/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      
      const data = await response.json();
      
      if (response.ok) {
        alert('Cuenta creada con éxito. Ahora podés iniciar sesión.');
        navigate('/login'); // Redirige al login
      } else {
        alert(`Error: ${data.error}`);
      }
    } catch (error) {
      console.error('Error al registrar:', error);
    }
  };

  return (
    <div className="contenedor-formulario">
      <h2>Crear Cuenta en Bicicletas India</h2>
      <form onSubmit={handleSubmit}>
        <input 
          type="text" name="nombre" placeholder="Tu Nombre Completo" 
          value={formData.nombre} onChange={handleChange} required 
        />
        <input 
          type="email" name="email" placeholder="Tu Correo Electrónico" 
          value={formData.email} onChange={handleChange} required 
        />
        <input 
          type="password" name="password" placeholder="Crear Contraseña" 
          value={formData.password} onChange={handleChange} required 
        />
        <button type="submit" className="btn-comprar">Registrarse</button>
      </form>
    </div>
  );
}

export default Register;