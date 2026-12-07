import React from 'react';
import { Link } from 'react-router-dom';


function Producto() {

  const productos = [
  {
    id: 1,
    nombre: "Teclado",
    precio: 15000,
    categoria: "Informática"
  },

  {
    id: 2,
    nombre: "Monitor",
    precio: 15000,
    categoria: "Informática"
  },
  {
    id: 3,
    nombre: "Parlante",
    precio: 15000,
    categoria: "Informática"
  },
 {
    id: 4,
    nombre: "Mouse",
    precio: 15000,
    categoria: "Informática"
  }
];

  return (
  productos.map((producto) => (
    <div className="tarjeta-proyecto" key={producto.id}>
      <h3>{producto.nombre}</h3>
      <p>Precio: ${producto.precio.toLocaleString()}</p>
      <p>Categoría: {producto.categoria}</p>
    </div>
  ))
  );
 
}

export default Producto;


