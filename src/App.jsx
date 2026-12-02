import "./App.css";
import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

// Componentes y Vistas
import Menu from "./components/Menu";
import Inicio from "./pages/Inicio";
import Proyectos from "./pages/Proyectos";
import SobreMi from "./pages/SobreMi";
import Contacto from "./pages/Contacto";
import Ejercicio1 from "./pages/Ejercicio1"; 
import EXAMEN from "./pages/EXAMEN"; 
import Estacion from "./pages/Estacion"
import casa from "./pages/casa";   


function App() {
  return (  
    <main className="portafolio">
   <BrowserRouter basename="/portafolio">
        {/* Navegación global */}
        <Menu />

        {/* Definición de rutas */}
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/Inicio" element={<Inicio />} />
          <Route path="/Proyectos" element={<Proyectos />} />
          <Route path="/SobreMi" element={<SobreMi />} />
          <Route path="/Contacto" element={<Contacto />} />
          <Route path="/Ejercicio1" element={<Ejercicio1 />} />
          <Route path="/EXAMEN" element={<EXAMEN />} />
          <Route path="/Estacion" element={<Estacion/>}/>
          <Route path="/casa" element={<casa/>}/>
          
        </Routes>
      </BrowserRouter>
    </main>
  );
}

export default App;