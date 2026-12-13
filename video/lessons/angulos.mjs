// Metáfora: El Abanico de 180° — una recta y las tres puntas de un triángulo siempre llenan un abanico de 180°.
export default {
  id: "angulos",
  title: "Ángulos",
  grade: "6° Básico",
  beats: [
    {
      say: "Imagina un abanico completamente abierto sobre una línea recta: forma medio giro exacto de ciento ochenta grados. Si una varilla lo parte en dos ángulos, ambos juntos llenan el abanico de ciento ochenta.",
      visual: { type: "angles", kind: "straight", a: 70, labels: ["70°", "110°"] },
      eq: "70° + 110° = 180°",
    },
    {
      say: "Por eso, si una parte del abanico mide setenta grados, la otra es lo que falta para ciento ochenta: ciento diez grados.",
      visual: { type: "angles", kind: "straight", a: 70, labels: ["70°", "?"] },
      eq: "180° − 70° = 110°",
    },
    {
      say: "Cuando dos rectas se cruzan como unas tijeras, se forman cuatro ángulos. Los que quedan frente a frente, opuestos por el vértice, siempre miden exactamente igual.",
      visual: { type: "angles", kind: "cross", a: 40, labels: ["40°", "140°", "40°", "140°"] },
      eq: "",
    },
    {
      say: "Y lo más sorprendente: las tres puntas de cualquier triángulo también llenan el abanico de ciento ochenta grados. Si recortas las tres esquinas y las juntas, forman una recta perfecta.",
      visual: { type: "angles", kind: "triangle", a: 50, b: 60, labels: ["50°", "60°", "70°"] },
      eq: "50° + 60° + 70° = 180°",
    },
    {
      say: "Si conoces dos puntas, encuentras la tercera restando a ciento ochenta: cincuenta más sesenta es ciento diez, y lo que falta para llenar el abanico es setenta grados.",
      visual: { type: "angles", kind: "triangle", a: 50, b: 60, labels: ["50°", "60°", "?"] },
      eq: "180° − 110° = 70°",
    },
    {
      say: "Un cuadrilátero se parte en dos triángulos, es decir, dos abanicos completos. Por eso sus cuatro ángulos siempre suman trescientos sesenta grados. Ojo con la trampa: nunca uses trescientos sesenta en un triángulo ni creas que un triángulo más grande suma más de ciento ochenta.",
      visual: { type: "angles", kind: "quad", labels: ["?", "?", "?", "?"] },
      eq: "2 · 180° = 360°",
    },
    {
      say: "Recuerda el abanico de ciento ochenta grados: una recta y las tres puntas de un triángulo siempre llenan ciento ochenta; los opuestos por el vértice son iguales, y un cuadrilátero suma trescientos sesenta.",
      visual: {
        type: "list",
        title: "El Abanico de 180°",
        items: ["🪭 Recta y triángulo llenan 180°.", "✖️ Opuestos por el vértice: iguales.", "◻️ Cuadrilátero: 2 abanicos = 360°.", "⚠️ Trampa: ningún triángulo suma 360°; por grande que sea, siempre da 180°."],
      },
      eq: "",
    },
  ],
};
