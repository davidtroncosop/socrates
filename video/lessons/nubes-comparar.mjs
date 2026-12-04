// Metáfora (3D): nubes de puntos. Si sube, relación positiva; si baja,
// negativa. Dos grupos se comparan con sus rectas de ajuste.
const A = [[1, 3.2], [2, 5.4], [3, 6.1], [4, 8.3], [5, 9.2], [6, 11.4], [7, 12.3]];
const B = [[1, 4.8], [2, 4.7], [3, 5.8], [4, 6.3], [5, 6.2], [6, 7.4], [7, 7.3]];
const D = [[1, 11], [2, 10.2], [3, 7.9], [4, 7.4], [5, 5.3], [6, 4.6], [7, 2.5]];
const cloud = (pts, id, color) => pts.map((p, i) => ({ id: `${id}${i}`, kind: "point", at: p, color, label: "", size: 0.12 }));
const board = (items) => ({ type: "board3d", x: [0, 8], y: [0, 13], ticks: { x: [2, 4, 6], y: [4, 8, 12] }, items });

export default {
  id: "nubes-comparar",
  title: "Comparar poblaciones con nubes de puntos",
  grade: "1° Medio",
  beats: [
    { say: "Una nube de puntos muestra cómo se relacionan dos cosas. Cada punto es un estudiante: horas de práctica, y su puntaje.", visual: board(cloud(A, "a", "blue")), eq: "" },
    { say: "Si al aumentar una, la otra tiende a subir, la relación es positiva.", visual: board([...cloud(A, "a", "blue"), { id: "la", kind: "line", m: 1.5, n: 2, color: "blue", dashed: true }]), eq: "Relación {{positiva}}" },
    { say: "Si la nube baja, la relación es negativa.", visual: board([...cloud(D, "d", "red"), { id: "ld", kind: "line", m: -1.35, n: 12.5, color: "red", dashed: true }]), eq: "Relación {{negativa}}" },
    {
      say: "Dos enjambres frente a frente: para comparar dos grupos, mira hacia dónde sube cada uno, con su recta de ajuste. El grupo A sube uno coma cinco por hora; el B, solo cero coma cinco.",
      visual: board([...cloud(A, "a", "blue"), ...cloud(B, "b", "amber"), { id: "la", kind: "line", m: 1.5, n: 2, color: "blue", label: "A", labelAt: [7.6, 12.6] }, { id: "lb", kind: "line", m: 0.5, n: 4, color: "amber", label: "B", labelAt: [7.6, 8.4] }]),
      eq: "A: y = 1,5x + 2   ·   B: y = 0,5x + 4",
    },
    {
      say: "Con seis horas, A predice once y B predice siete: en el grupo A, el puntaje crece más rápido.",
      visual: board([...cloud(A, "a", "blue"), ...cloud(B, "b", "amber"), { id: "la", kind: "line", m: 1.5, n: 2, color: "blue", label: "A", labelAt: [7.6, 12.6] }, { id: "lb", kind: "line", m: 0.5, n: 4, color: "amber", label: "B", labelAt: [7.6, 8.4] }, { id: "v", kind: "line", x: 6, color: "green", dashed: true }, { id: "pa", kind: "point", at: [6, 11], label: "11", color: "blue" }, { id: "pb", kind: "point", at: [6, 7], label: "7", color: "amber", dy: -0.6 }]),
      eq: "A: {{11}}   ·   B: {{7}}",
    },
    {
      say: "Recuerda: mira hacia dónde va la nube, positiva o negativa, y para comparar grupos, compara la inclinación de sus rectas.",
      visual: { type: "list", title: "Nubes de puntos", items: ["↗️ Sube: relación positiva", "↘️ Baja: relación negativa", "📏 Comparar: la recta más inclinada crece más rápido"] },
      eq: "",
    },
    {
      // Cierre: la metáfora v2 y su frase gancho (auditoría v2, Catalogo_Metaforas_190).
      say: "Compara dónde está el centro de cada enjambre y qué tan desparramado está.",
      visual: { type: "cards", items: [{ icon: "📈", title: "Dos Enjambres Frente a Frente", text: "Compara dónde está el centro de cada enjambre y qué tan desparramado está." }] },
      eq: "",
    },
  ],
};
