import React, { useState } from 'react';
import './Contacto.css';
import emailjs from '@emailjs/browser';

function prueba() {
  // Estado para gestionar los datos del formulario
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    motivo: 'consulta',
    mensaje: '',
    terminos: false
  });

  const mapUrl = "https://www.google.com/maps/search/?api=1&query=Comunidad+Vitiche+Tartagal+Salta";

  // Manejador de cambios en los inputs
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

    // Integración de tus credenciales reales de EmailJS
    emailjs.sendForm('service_1tx0ni3', 'template_r8zjo9q', e.target, 'M_ONwDWQoktySeDT7')
      .then((result) => {
        console.log('Datos enviados:', formData);
        alert('¡Formulario enviado con éxito!');

        // Limpia los campos del formulario tras el envío exitoso
        setFormData({
          nombre: '',
          email: '',
          motivo: 'consulta',
          mensaje: '',
          terminos: false
        });
      }, (error) => {
        console.error('Error al enviar el formulario:', error);
        alert('Error al enviar el formulario. Por favor, inténtalo de nuevo.');
      });
  };


  return (
  
    <div className="contacto-container">
      <h1>Contacto</h1>
      
      {/* Sección de datos de contacto */}
      <div className="contacto-info">
        <p><strong>Dirección:</strong> Comunidad Vitiche S/N, Av. Andino, Tartagal – Salta</p>
        <p><strong>Correo:</strong> mariadanielape27@gmail.com</p>
        <p><strong>Teléfono:</strong> +54 38736 644649</p>
        <p>
          <strong>LinkedIn:</strong>{" "}
          <a 
            href="https://linkedin.com/in/maria-daniela-perez-841a58382" 
            target="_blank" 
            rel="noopener noreferrer"
          >
            linkedin.com/in/maria-daniela-perez-841a58382
          </a>
        </p>

        <a 
          href={mapUrl} 
          target="_blank" 
          rel="noopener noreferrer" 
          className="btn btn-mapa"
        >
          Buscar en Google Maps
        </a>
      </div>

      <hr className="divider" />

      
      <button onClick={() => alert('Bienvenida a mi portfolio')}>Bienvenida</button>
    </div>
    
  );
  
}
export default prueba;