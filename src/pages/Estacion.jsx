
import React, { useState } from 'react';



function Estacion() {

  // Lista de productos
  const [productos, setProductos] = useState([
    {
      id: 1,
      nombre: "Teclado",
      precio: 15000,
      categoria: "Informática"
    },
    {
      id: 2,
      nombre: "Monitor",
      precio: 25000,
      categoria: "Informática"
    },
    {
      id: 3,
      nombre: "Parlante",
      precio: 10000,
      categoria: "Audio"
    }
  ]);

  // Estados para modificar
  const [nombre, setNombre] = useState("");
  const [precio, setPrecio] = useState("");
  const [idEditar, setIdEditar] = useState(null);

  // ELIMINAR PRODUCTO
  const eliminarProducto = (id) => {

    const listaActualizada = productos.filter(
      (producto) => producto.id !== id
    );

    setProductos(listaActualizada);
  };

  // MODIFICAR: cargar datos en los inputs
  const modificarProducto = (producto) => {

    setNombre(producto.nombre);
    setPrecio(producto.precio);
    setIdEditar(producto.id);

  };

  // ACTUALIZAR PRODUCTO
  const actualizarProducto = () => {

    const listaActualizada = productos.map((producto) => {

      if (producto.id === idEditar) {

        return {
          ...producto,
          nombre: nombre,
          precio: Number(precio)
        };

      }

      return producto;

    });

    setProductos(listaActualizada);

    setNombre("");
    setPrecio("");
    setIdEditar(null);

  };

  return (

    <div className="contenedor-productos">

      <h2>Gestión de productos</h2>

      {/* FORMULARIO */}

      <input
        type="text"
        placeholder="Nombre"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
      />

      <input
        type="number"
        placeholder="Precio"
        value={precio}
        onChange={(e) => setPrecio(e.target.value)}
      />

      <button onClick={actualizarProducto}>
        Actualizar
      </button>

      {/* LISTA DE PRODUCTOS */}

      {productos.map((producto) => (

        <div className="tarjeta-proyecto" key={producto.id}>

          <h3>{producto.nombre}</h3>

          <p>Precio: ${producto.precio.toLocaleString()}</p>

          <p>Categoría: {producto.categoria}</p>

          {/* BOTÓN MODIFICAR */}

          <button onClick={() => modificarProducto(producto)}>
            Modificar
          </button>

          {/* BOTÓN ELIMINAR */}

          <button onClick={() => eliminarProducto(producto.id)}>
            Eliminar
          </button>

        </div>

      ))}

    </div>

  );

}

export default Estacion;
