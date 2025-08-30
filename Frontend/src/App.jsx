import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Inicio from "./paginas/Inicio";
import Clasificacion from "./paginas/Clasificacion";
import "./App.css";

export default function App() {
  return (
    <BrowserRouter>
      <header className="qhachwa-header">
        <h1>Qhachwa</h1>
        <nav>
          <Link to="/" className="qhachwa-link">Inicio</Link>
          <Link to="/clasificacion" className="qhachwa-link">Clasificar Papa</Link>
        </nav>
      </header>
      <main className="qhachwa-main">
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/clasificacion" element={<Clasificacion />} />
        </Routes>
      </main>
      <footer className="qhachwa-footer">
        <small>© 2025 Qhachwa - Clasificación inteligente de papas nativas</small>
      </footer>
    </BrowserRouter>
  );
}