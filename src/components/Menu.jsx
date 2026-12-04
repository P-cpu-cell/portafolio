import React from 'react';
import { Link } from 'react-router-dom';

function Menu() {
  return (
    <main className="portafolio">
      <nav className="menu">
        <Link to="/Inicio">Inicio</Link>
        <Link to="/SobreMi">SobreMi</Link>
        <Link to="/Proyectos">Proyectos</Link>
        <Link to="/Contacto">Contacto</Link>
         <Link to="/EXAMEN2">EXAMEN2</Link>
        <Link to="/EXAMEN">EXAMEN</Link>
        <Link to="/ECOS">ECOS</Link>

      </nav>
    </main>
  );
}

export default Menu;