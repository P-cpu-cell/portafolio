
import React from 'react';
import { Link } from 'react-router-dom';
import './CASO2ES.css';

function Caso2() {

  // Función para mostrar mensajes
  const mostrarMensaje = (seccion) => {
    alert("Ingresaste a " + seccion);
  };

  return (
    <main className="SUBMENU">

      <h1>Mi aplicación</h1>

      <nav className="menu">

        <Link to="/Inicio">Inicio</Link>

        <Link to="/SobreMi">SobreMi</Link>

        <Link to="/Proyectos">Proyectos</Link>

        <Link to="/Contacto">Contacto</Link>

        <Link to="/EXAMEN">EXAMEN</Link>

        <Link to="/Caso2">Caso2</Link>

      </nav>

      <button onClick={() => mostrarMensaje("Inicio")}>
        Inicio
      </button>

      <button onClick={() => mostrarMensaje("Sobre mí")}>
        Sobre mí
      </button>

      <button onClick={() => mostrarMensaje("Proyectos")}>
        Proyectos
      </button>

      <button onClick={() => mostrarMensaje("Contacto")}>
        Contacto
      </button>

      <button
        className="btn btn-mapa"
        onClick={() => window.open(
          'https://www.google.com/maps/search/?api=1&query=Comunidad+Vitiche+Tartagal+Salta',
          '_blank'
        )}
      >
        Ver mi ubicación en Google Maps
      </button>

    </main>
  );
}

export default Caso2;


