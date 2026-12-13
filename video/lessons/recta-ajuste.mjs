// Metáfora: una recta que pasa por el medio de la nube.
const pts = [[1, 3], [2, 4], [2, 6], [3, 7], [4, 8], [5, 10], [5, 12], [6, 12]];

export default {
  id: "recta-ajuste",
  title: "Recta de ajuste",
  grade: "1° Medio",
  beats: [
    {
      say: "Cada punto es un estudiante: horas de estudio hacia el lado y puntaje hacia arriba. Juntos forman una nube de puntos.",
      visual: { type: "plane", max: 13, points: pts.map(([x, y]) => [x, y, ""]) },
    },
    {
      say: "La nube sube: quienes estudian más tienden a sacar más puntaje. Imagina una flecha que atraviesa el enjambre equilibrando los puntos arriba y abajo: esa recta que pasa por el medio de la nube se llama recta de ajuste.",
      visual: { type: "plane", max: 13, points: pts.map(([x, y]) => [x, y, ""]), line: [2, 1] },
      eq: "y = 2x + 1",
    },
    {
      say: "La recta sirve para estimar. Con cinco horas: dos por cinco más uno, once puntos.",
      visual: { type: "plane", max: 13, points: [...pts.map(([x, y]) => [x, y, ""]), [5, 11, "(5, 11)"]], line: [2, 1] },
      eq: "2 · 5 + 1 = 11",
    },
    {
      say: "La pendiente dice cuánto sube por cada paso. Entre una hora y cuatro horas, la recta sube de tres a nueve: seis puntos en tres horas, dos puntos por hora.",
      visual: { type: "plane", max: 13, points: [[1, 3, "(1, 3)"], [4, 9, "(4, 9)"]], line: [2, 1] },
      eq: "(9 − 3) ÷ (4 − 1) = {{2}}",
    },
    {
      say: "La recta también sirve al revés. Si alguien sacó nueve puntos, ¿cuántas horas sugiere el modelo? Dos equis más uno igual nueve: equis es cuatro horas.",
      visual: { type: "plane", max: 13, points: [...pts.map(([x, y]) => [x, y, ""]), [4, 9, "(4, 9)"]], line: [2, 1] },
      eq: "2x + 1 = 9 → x = {{4}}",
    },
    {
      say: "Ojo: es una estimación. Los puntos reales no caen justo en la recta, y estudiar más no garantiza la nota.",
      visual: { type: "cards", items: [{ icon: "⚠️", title: "Es una estimación", text: "Muestra una tendencia, no una certeza" }] },
    },
    {
      say: "Recuerda: la recta de ajuste pasa por el medio de la nube. Para estimar, reemplaza x en la recta.",
      visual: {
        type: "list",
        title: "La Recta del Enjambre",
        items: ["☁️ Pasa por el medio de la nube.", "📈 Pendiente: cuánto sube por paso.", "🔮 Sirve para estimar."],
      },
    },
  ],
};
