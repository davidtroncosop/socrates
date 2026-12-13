// Metáfora: El Mosaico de Triángulos — desde una esquina salen n − 2 triángulos de 180°; nunca multipliques por n.
export default {
  id: "angulos-poligonos",
  title: "Ángulos de los polígonos",
  grade: "7° Básico",
  beats: [
    {
      say: "Un polígono es una figura plana cerrada formada solo por lados rectos, y sus ángulos interiores son las esquinas de adentro. Imagina que quieres cubrir un pentágono de cinco lados con un mosaico de triángulos sin que se crucen. ¿Cuántos triángulos caben adentro?",
      visual: { type: "poly", n: 5 },
    },
    {
      say: "Párate en una sola esquina y traza diagonales hacia las demás. El pentágono se arma como un mosaico de tres triángulos: cinco menos dos.",
      visual: { type: "poly", n: 5, diagonals: true },
      eq: "5 − 2 = 3 triángulos",
    },
    {
      say: "Como cada triángulo del mosaico suma ciento ochenta grados, tres triángulos suman quinientos cuarenta grados.",
      eq: "3 · 180° = 540°",
    },
    {
      say: "Con seis lados el mosaico tiene cuatro triángulos. Ojo con la trampa: siempre salen dos triángulos menos que la cantidad de lados, nunca multipliques por ene.",
      visual: { type: "poly", n: 6, diagonals: true },
      eq: "(6 − 2) · 180° = 720°",
    },
    {
      say: "Si el polígono es regular, todos sus ángulos son iguales. Reparte la suma en partes iguales: setecientos veinte dividido en seis da ciento veinte grados cada uno.",
      eq: "720° ÷ 6 = 120°",
    },
    {
      say: "Y los ángulos exteriores son todavía más simples: al dar la vuelta por fuera de cualquier polígono, siempre giras trescientos sesenta grados, una vuelta completa.",
      visual: { type: "cards", items: [{ icon: "🔄", title: "Exteriores: 360°", text: "Una vuelta completa, en cualquier polígono" }] },
      eq: "",
    },
    {
      say: "Recuerda el mosaico de triángulos: desde una esquina salen ene menos dos triángulos de ciento ochenta grados; nunca multipliques por ene, y los exteriores siempre suman trescientos sesenta.",
      visual: {
        type: "list",
        title: "El Mosaico de Triángulos",
        items: ["🔺 Desde una esquina: n − 2 triángulos.", "➕ Suma interior: (n − 2) · 180° (nunca n · 180°).", "⚖️ Regular: reparte la suma entre n.", "🔄 Exteriores: siempre 360°."],
      },
    },
  ],
};
