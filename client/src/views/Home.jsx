import React, { useState, useEffect } from 'react';
import '../css/Home.css';

function Home() {
  const [bicicletas, setBicicletas] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    // Función para llamar a tu API en Node.js
    const obtenerBicicletas = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/products');
        const data = await response.json();
        setBicicletas(data);
        setCargando(false);
      } catch (error) {
        console.error('Error al cargar las bicicletas:', error);
        setCargando(false);
      }
    };

    obtenerBicicletas();
  }, []);

  return (
    <main className="contenido-home">
      <h2>Nuestro Catálogo</h2>
      
      {cargando ? (
        <p>Cargando bicicletas...</p>
      ) : (
        <div className="grilla-productos">
          {bicicletas.length > 0 ? (
            bicicletas.map((bici) => (
              <div key={bici._id} className="tarjeta-bici">
                {/* Mostramos la primera imagen si existe */}
                <div className="imagen-contenedor">
                  {bici.imagenes && bici.imagenes.length > 0 ? (
                    <img src={bici.imagenes[0]} alt={`Bicicleta ${bici.modelo}`} className="imagen-bici" />
                  ) : (
                    <div className="imagen-placeholder">Sin imagen</div>
                  )}
                </div>
                <h4>{bici.modelo}</h4>
                <p className="descripcion-corta">{bici.descripcion}</p>
                <p className="tipo-bici">{bici.tipo}</p>
                <p className="precio">${bici.precio.toLocaleString('es-AR')}</p>
                <p className="stock">Stock disponible: {bici.stock}</p>
                <button className="btn-comprar">Agregar al carrito</button>
              </div>
            ))
          ) : (
            <p>Todavía no hay bicicletas cargadas en el sistema.</p>
          )}
        </div>
      )}
    </main>
  );
}

export default Home;