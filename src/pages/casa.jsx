
import React, { useState } from 'react';
import './casa.css';
import emailjs from '@emailjs/browser';

function Casa() {

  // Estado para guardar los datos del formulario
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    motivo: 'consulta',
    mensaje: '',
    terminos: false
  });

  // Dirección de Google Maps
  const mapUrl = "https://www.google.com/maps/search/?api=1&query=Comunidad+Vitiche+Tartagal+Salta";

  // Manejador de cambios en los campos
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  // Manejador del envío del formulario
  const handleSubmit = (e) => {
    e.preventDefault();

    emailjs.sendForm(
      'service_1tx0ni3',
      'template_r8zjo9q',
      e.target,
      'M_ONwDWQoktySeDT7'
    )
    .then((result) => {

      console.log('Datos enviados:', result);

      alert('¡Formulario enviado con éxito!');

      // Limpiar formulario
      setFormData({
        nombre: '',
        email: '',
        motivo: 'consulta',
        mensaje: '',
        terminos: false
      });

    })
    .catch((error) => {

      console.error('Error al enviar:', error);

      alert('Error al enviar el formulario.');
    });
  };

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
          <strong>Correo:</strong>
          mariadanielape27@gmail.com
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

      {/* Formulario de contacto */}
      <h2>Envíame un mensaje</h2>

      <form
        onSubmit={handleSubmit}
        className="contacto-form"
      >

        {/* Nombre */}
        <div className="form-group">

          <label htmlFor="nombre">
            Nombre completo:
          </label>

          <input
            type="text"
            id="nombre"
            name="nombre"
            value={formData.nombre}
            onChange={handleChange}
            placeholder="Ej: María Pérez"
            required
          />

        </div>

        {/* Correo */}
        <div className="form-group">

          <label htmlFor="email">
            Correo electrónico:
          </label>

          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="ejemplo@correo.com"
            required
          />

        </div>

        {/* Motivo */}
        <div className="form-group">

          <label htmlFor="motivo">
            Motivo:
          </label>

          <select
            id="motivo"
            name="motivo"
            value={formData.motivo}
            onChange={handleChange}
          >

            <option value="consulta">
              Consulta general
            </option>

            <option value="presupuesto">
              Presupuesto
            </option>

            <option value="soporte">
              Soporte
            </option>

          </select>

        </div>

        {/* Mensaje */}
        <div className="form-group">

          <label htmlFor="mensaje">
            Mensaje:
          </label>

          <textarea
            id="mensaje"
            name="mensaje"
            rows="4"
            value={formData.mensaje}
            onChange={handleChange}
            placeholder="Escribe tu mensaje aquí..."
            required
          />

        </div>

        {/* Términos y condiciones */}
        <div className="form-group checkbox-group">

          <label>

            <input
              type="checkbox"
              name="terminos"
              checked={formData.terminos}
              onChange={handleChange}
              required
            />

            Acepto los términos y condiciones

          </label>

        </div>

        {/* Botón de envío */}
        <button
          type="submit"
          className="btn"
        >
          Enviar formulario
        </button>

      </form>

    </div>
  );
}

export default Casa;
