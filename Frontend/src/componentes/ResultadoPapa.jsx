import React from "react";

const colores = {
  óptima: "#388e3c",
  mediana: "#fbc02d",
  defectuosa: "#d32f2f",
  tipo: "#1976d2"
};

export default function ResultadoPapa({ resultado }) {
  if (!resultado) return null;
  const color = colores[resultado.categoria] || "#6d4c41";
  return (
    <div style={{
      marginTop: "1rem",
      padding: "1rem",
      border: `2px solid ${color}`,
      borderRadius: "8px",
      background: "#fff8e1",
      textAlign: "center"
    }}>
      <h3 style={{ color }}>Resultado de Clasificación</h3>
      <p>
        <strong>Categoría:</strong>{" "}
        <span style={{ color, fontWeight: "bold" }}>{resultado.categoria}</span>
      </p>
      <p>
        <strong>Confianza:</strong> {(resultado.confianza * 100).toFixed(2)}%
      </p>
      <span style={{ fontSize: "2rem" }}>🥔</span>
    </div>
  );
}