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
import Caso2 from "./pages/Caso2";
import Producto from "./pages/Producto";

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
          <Route path="/Caso2" element={<Caso2 />} />
          <Route path="Producto" element={<Producto/>}/>
          <Route path="Examen" element={<EXAMEN/>}/>
          
        </Routes>
      </BrowserRouter>
    </main>
  );
}

export default App;