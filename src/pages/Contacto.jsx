
import React from 'react';
import './Contacto.css';

function Contacto() {

  const mapUrl = "https://www.google.com/maps/search/?api=1&query=Plaza+9+de+Julio+Salta+Argentina";

  return (

    <div className="contacto-container">

      <h1>Contacto</h1>

      <div className="contacto-info">

        <p>
          <strong>Lugar:</strong> Plaza 9 de Julio
        </p>

        <p>
          <strong>Dirección:</strong> Salta Capital, Argentina
        </p>

        <a
          href={mapUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-mapa"
        >
          Ver ubicación en Google Maps
        </a>

      </div>

      <h2>Ubicación</h2>

      <div className="mapa-contenedor">

        <iframe
          title="Plaza 9 de Julio - Salta Capital"
          src="https://maps.google.com/maps?q=Plaza%209%20de%20Julio%2C%20Salta%2C%20Argentina&output=embed"
          width="100%"
          height="350"
          style={{ border: 0 }}
          loading="lazy"
          allowFullScreen
        >
        </iframe>

      </div>

    </div>

  );

}

export default Contacto;
