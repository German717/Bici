import React, { useState } from 'react';
import '../css/Admin.css';

function Admin() {
  const [biciData, setBiciData] = useState({
    modelo: '',
    descripcion: '',
    tipo: 'MTB',
    precio: '',
    stock: '',
    imagenUrl: ''
  });

  const handleChange = (e) => {
    setBiciData({ ...biciData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Preparamos los datos para que coincidan con el modelo de Mongoose
    const productoAEnviar = {
      ...biciData,
      precio: Number(biciData.precio),
      stock: Number(biciData.stock),
      // El backend espera un array de strings para las imágenes
      imagenes: biciData.imagenUrl ? [biciData.imagenUrl] : [] 
    };

    try {
      // 1. Buscamos el token guardado en el navegador
      const token = localStorage.getItem('token'); 

      const response = await fetch('http://localhost:5000/api/products', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          // 2. Enviamos la llave de seguridad al backend
          'x-auth-token': token 
        },
        body: JSON.stringify(productoAEnviar)
      });

      if (response.ok) {
        alert('¡Bicicleta agregada al stock con éxito!');
        // Limpiamos el formulario
        setBiciData({ modelo: '', descripcion: '', tipo: 'MTB', precio: '', stock: '', imagenUrl: '' });
      } else {
        const data = await response.json();
        alert(`Error al guardar: ${data.error}`);
      }
    } catch (error) {
      console.error('Error en la petición:', error);
      alert('Hubo un error al conectar con el servidor.');
    }
  };

  return (
    <div className="contenedor-admin">
      <h2>Panel de Administración: Ingreso de Stock</h2>
      <form onSubmit={handleSubmit} className="formulario-admin">
        
        <div className="grupo-input">
          <label>Modelo de la Bicicleta</label>
          <input type="text" name="modelo" value={biciData.modelo} onChange={handleChange} required />
        </div>

        <div className="grupo-input">
          <label>Descripción</label>
          <textarea name="descripcion" value={biciData.descripcion} onChange={handleChange} rows="3" required />
        </div>

        <div className="grupo-input">
          <label>Tipo</label>
          <select name="tipo" value={biciData.tipo} onChange={handleChange}>
            <option value="MTB">Mountain Bike (MTB)</option>
            <option value="Paseo">Paseo / Urbana</option>
            <option value="Ruta">Ruta</option>
          </select>
        </div>

        <div className="grupo-input-doble">
          <div className="grupo-input">
            <label>Precio ($)</label>
            <input type="number" name="precio" value={biciData.precio} onChange={handleChange} required min="0" />
          </div>
          <div className="grupo-input">
            <label>Stock (Unidades)</label>
            <input type="number" name="stock" value={biciData.stock} onChange={handleChange} required min="0" />
          </div>
        </div>

        <div className="grupo-input">
          <label>URL de la Imagen</label>
          <input type="url" name="imagenUrl" value={biciData.imagenUrl} onChange={handleChange} placeholder="https://ejemplo.com/foto.jpg" />
        </div>

        <button type="submit" className="btn-guardar">Guardar Bicicleta</button>
      </form>
    </div>
  );
}

export default Admin;