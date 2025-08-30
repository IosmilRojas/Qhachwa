import React, { useState } from "react";
import SubirPapa from "../componentes/SubirPapa";
import ResultadoPapa from "../componentes/ResultadoPapa";

export default function Clasificacion() {
  const [resultado, setResultado] = useState(null);

  return (
    <section style={{
      maxWidth: "500px",
      margin: "2rem auto",
      padding: "2rem",
      background: "#fffde7",
      borderRadius: "12px",
      boxShadow: "0 2px 8px #ffe0b2"
    }}>
      <h2 style={{ textAlign: "center", color: "#6d4c41" }}>
        <span role="img" aria-label="Papa">🥔</span> Clasificación de Papas
      </h2>
      <SubirPapa onResultado={setResultado} />
      <ResultadoPapa resultado={resultado} />
    </section>
  );
}