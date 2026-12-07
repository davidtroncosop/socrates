// Metáfora: una linterna que proyecta una sombra más grande.
const tri = (k) => [[1 * k, 1 * k], [3 * k, 1 * k], [1 * k, 2 * k]];

export default {
  id: "homotecia",
  title: "Homotecia",
  grade: "1° Medio",
  beats: [
    {
      say: "Una homotecia agranda o achica una figura desde un punto, como una linterna que proyecta una sombra en la pared.",
      visual: { type: "cards", items: [{ icon: "🔦", title: "Homotecia", text: "Agrandar o achicar desde un punto" }] },
    },
    {
      say: "Este triángulo tiene un vértice en uno, dos.",
      visual: { type: "plane", max: 7, polygons: [tri(1)], points: [[1, 2]] },
    },
    {
      say: "Con razón dos desde el origen, cada coordenada se multiplica por dos. El punto uno, dos llega a dos, cuatro. Todo el triángulo mide el doble.",
      visual: { type: "plane", max: 7, polygons: [tri(1), tri(2)], points: [[1, 2], [2, 4]] },
      eq: "k = 2: (1, 2) → (2, 4)",
    },
    {
      say: "Con razón tres, cada largo mide el triple: es como alejar la linterna para que la sombra crezca. Un lado de siete centímetros pasa a medir veintiuno.",
      visual: { type: "bar", total: "Imagen: 7 cm · 3 = 21 cm", parts: 3, filled: 3, partLabel: "7 cm", caption: "k = 3: tres veces el lado original" },
      eq: "7 · 3 = {{21 cm}}",
    },
    {
      say: "Si la razón es un medio, cada largo se achica a la mitad. Un lado de dieciséis centímetros pasa a ocho.",
      visual: { type: "bar", total: "Original: 16 cm", parts: 2, filled: 1, partLabel: "8 cm", caption: "k = 1/2: la mitad de cada largo" },
      eq: "16 · 1/2 = {{8 cm}}",
    },
    {
      say: "Recuerda: la razón k dice cuántas veces. Mayor que uno agranda, menor que uno achica. Cada largo y cada coordenada desde el centro se multiplican por k.",
      visual: {
        type: "list",
        title: "Homotecia",
        items: ["🔦 Se agranda o achica desde un punto.", "✖️ Todo se multiplica por k.", "🔼 k > 1 agranda; 🔽 k < 1 achica."],
      },
    },
  ],
};
