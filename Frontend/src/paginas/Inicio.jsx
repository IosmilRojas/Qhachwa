import React from "react";

export default function Inicio() {
  return (
    <section
      style={{
        textAlign: "center",
        marginTop: "3rem",
        background: "#fffde7",
        borderRadius: "12px",
        padding: "2rem",
        boxShadow: "0 2px 8px #ffe0b2",
      }}
    >
      <img
        src="https://cdn-icons-png.flaticon.com/512/415/415733.png"
        alt="Papa"
        width={80}
      />
      <h2>Bienvenido a Qhachwa</h2>
      <p>
        Sistema inteligente para la clasificación de papas nativas.
        <br />
        Sube una imagen y descubre la categoría de tu papa:{" "}
        <b>Óptima, Mediana, Defectuosa o Tipo</b>.
      </p>
    </section>
  );
}