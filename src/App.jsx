import "./App.css";
import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

// Componentes y Vistas
import Menu from "./components/Menu";
import Inicio from "./pages/Inicio";
import Proyectos from "./pages/Proyectos";
import SobreMi from "./pages/SobreMi";
import Contacto from "./pages/Contacto";

import EXAMEN from "./pages/EXAMEN"; 
import EXAMEN2 from "./pages/EXAMEN2";
import ECOS from "./pages/ECOS";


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
          <Route path="/EXAMEN" element={<EXAMEN />} />
          <Route path="/EXAMEN2" element={<EXAMEN2 />} />
         <Route path="/ECOS" element={<ECOS />} />
          
          
        </Routes>
      </BrowserRouter>
    </main>
  );
}

export default App;