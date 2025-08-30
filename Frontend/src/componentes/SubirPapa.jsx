import React, { useState } from "react";
import { clasificarPapa } from "../api/papas";

export default function SubirPapa({ onResultado }) {
  const [archivo, setArchivo] = useState(null);
  const [cargando, setCargando] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!archivo) return;
    setCargando(true);
    const resultado = await clasificarPapa(archivo);
    onResultado(resultado);
    setCargando(false);
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "1rem", textAlign: "center" }}>
      <input
        type="file"
        accept="image/*"
        onChange={(e) => setArchivo(e.target.files[0])}
        style={{ marginBottom: "1rem" }}
      />
      <br />
      <button
        type="submit"
        disabled={cargando || !archivo}
        style={{
          padding: "0.7rem 1.5rem",
          background: "#a1887f",
          color: "#fff",
          border: "none",
          borderRadius: "6px",
          fontWeight: "bold",
          cursor: cargando ? "not-allowed" : "pointer"
        }}
      >
        {cargando ? "Clasificando..." : "Clasificar Papa"}
      </button>
    </form>
  );
}