import React, { createContext, useState, useContext } from 'react';

// 1. Creamos el contexto
const CartContext = createContext();

// 2. Creamos un hook personalizado para usar el carrito fácilmente en cualquier lado
export const useCart = () => {
  return useContext(CartContext);
};

// 3. Proveedor del contexto que envolverá nuestra App
export const CartProvider = ({ children }) => {
  const [carrito, setCarrito] = useState([]);

  // Función para agregar una bici al carrito
  const agregarAlCarrito = (producto) => {
    setCarrito((carritoActual) => {
      // Verificamos si la bici ya está en el carrito
      const itemExistente = carritoActual.find(item => item._id === producto._id);
      
      if (itemExistente) {
        // Si ya está, le sumamos 1 a la cantidad
        return carritoActual.map(item => 
          item._id === producto._id 
            ? { ...item, cantidad: item.cantidad + 1 } 
            : item
        );
      }
      // Si no está, la agregamos con cantidad 1
      return [...carritoActual, { ...producto, cantidad: 1 }];
    });
  };

  // Función para sacar una bici entera del carrito
  const eliminarDelCarrito = (id) => {
    setCarrito(carritoActual => carritoActual.filter(item => item._id !== id));
  };

  // Función para limpiar todo después de pagar
  const vaciarCarrito = () => {
    setCarrito([]);
  };

  return (
    <CartContext.Provider value={{ carrito, agregarAlCarrito, eliminarDelCarrito, vaciarCarrito }}>
      {children}
    </CartContext.Provider>
  );
};