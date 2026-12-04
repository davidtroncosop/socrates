// Metáfora (3D): un jardín con 18 m de reja. Con el mismo perímetro caben
// rectángulos distintos, y el más parejo encierra más espacio.
const garden = (w, h, label) => ({
  type: "board3d", x: [-1, 10], y: [-1, 6],
  items: [
    { id: "g", kind: "tiles", x: 0, y: 0, w, h, color: "lime", label },
    { id: "c1", kind: "seg", from: [0, 0], to: [w, 0], color: "amber", width: 0.07, label: `${w}`, dy: -0.4 },
    { id: "c2", kind: "seg", from: [w, 0], to: [w, h], color: "amber", width: 0.07, label: `${h}`, dx: 0.4, dy: 0 },
    { id: "c3", kind: "seg", from: [w, h], to: [0, h], color: "amber", width: 0.07 },
    { id: "c4", kind: "seg", from: [0, h], to: [0, 0], color: "amber", width: 0.07 },
  ],
});

export default {
  id: "base-rectangulos-disenar",
  title: "Diseñar rectángulos",
  grade: "6° Básico",
  beats: [
    { say: "Tenemos dieciocho metros de reja para cercar un jardín rectangular.", visual: garden(6, 3, ""), eq: "Perímetro: 18 m" },
    { say: "Un rectángulo tiene dos largos y dos anchos. Por eso, largo más ancho es la mitad de la reja: nueve.", eq: "largo + ancho = 18 ÷ 2 = {{9}}" },
    { say: "Seis por tres: este jardín tiene dieciocho metros cuadrados.", visual: garden(6, 3, "18 m²"), eq: "6 · 3 = {{18}} m²" },
    { say: "Con la misma reja, ocho por uno: ¡solo ocho metros cuadrados!", visual: garden(8, 1, "8 m²"), eq: "8 · 1 = {{8}} m²" },
    { say: "Y cinco por cuatro: veinte metros cuadrados. El más parejo encierra más espacio.", visual: garden(5, 4, "20 m²"), eq: "5 · 4 = {{20}} m²" },
    {
      say: "Mismo perímetro, distinta área. Mientras más parecidos son el largo y el ancho, más espacio adentro.",
      visual: { type: "table", highlight: 2, headers: ["Largo · ancho", "Perímetro", "Área"], rows: [["8 · 1", "18 m", "8 m²"], ["6 · 3", "18 m", "18 m²"], ["5 · 4", "18 m", "{{20 m²}}"]] },
      eq: "",
    },
    {
      say: "Recuerda: la mitad del perímetro es largo más ancho, el área es largo por ancho, y el rectángulo más parejo encierra más.",
      visual: { type: "list", title: "Diseñar rectángulos", items: ["➗ Perímetro ÷ 2 = largo + ancho", "✖️ Área = largo · ancho", "⬜ Más parejo, más área"] },
    },
    {
      // Cierre: la metáfora v2 y su frase gancho (auditoría v2, Catalogo_Metaforas_190).
      say: "Con la misma reja puedes encerrar jardines de áreas distintas: el más cuadrado es el más grande.",
      visual: { type: "cards", items: [{ icon: "🟦", title: "Mismo Cerco, Distinto Jardín", text: "Con la misma reja puedes encerrar jardines de áreas distintas: el más cuadrado es el más grande." }] },
      eq: "",
    },
  ],
};
