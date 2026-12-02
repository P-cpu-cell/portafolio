
import React from 'react';
import './Estacion.css';

function Estacion() {

  // Dirección de Google Maps
  const mapUrl = "https://www.google.com/maps/search/?api=1&query=Comunidad+Vitiche+Tartagal+Salta";

  return (
    <div className="contacto-container">

      <h1>Contacto</h1>

      {/* Mis datos personales */}
      <div className="contacto-info">

        <p>
          <strong>Dirección:</strong>
          Comunidad Vitiche S/N, Av. Andino,
          Tartagal – Salta.
        </p>

      

        <p>
          <strong>Teléfono:</strong>
          +54 38736 644649
        </p>

        <p>
          <strong>LinkedIn:</strong>
          <a
            href="https://linkedin.com/in/maria-daniela-perez-841a58382"
            target="_blank"
            rel="noopener noreferrer"
          >
            Mi perfil de LinkedIn
          </a>
        </p>

      </div>

      <hr className="divider" />

      {/* Mi ubicación */}
      <h2>Mi ubicación</h2>

      <a
        href={mapUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn-mapa"
      >
        Ver mi ubicación en Google Maps
      </a>
      <button> hola bienvenida  </button>
    </div>
  );
}

export default Estacion;
