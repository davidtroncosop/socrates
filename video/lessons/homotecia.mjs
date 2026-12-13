// Metáfora: La Linterna y la Sombra — desde un centro, k agranda o achica sin deformar: multiplica cada medida por k.
const tri = (k) => [[1 * k, 1 * k], [3 * k, 1 * k], [1 * k, 2 * k]];

export default {
  id: "homotecia",
  title: "Homotecia",
  grade: "1° Medio",
  beats: [
    {
      say: "Imagina encender una linterna frente a una figura de cartón y mirar su sombra en la pared: como un proyector de cine, al acercarla o alejarla la sombra crece o se achica sin deformarse jamás. Eso es una homotecia.",
      visual: { type: "cards", items: [{ icon: "🔦", title: "La Linterna y la Sombra", text: "Desde un centro, k agranda o achica sin deformar" }] },
    },
    {
      say: "Este triángulo original tiene un vértice en uno, dos, iluminado desde el origen.",
      visual: { type: "plane", max: 7, polygons: [tri(1)], points: [[1, 2]] },
    },
    {
      say: "Con razón ka igual a dos desde la linterna en el origen, cada coordenada se multiplica por dos. El punto uno, dos salta a dos, cuatro, y toda la sombra mide el doble.",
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
      say: "Recuerda el truco de la linterna y la sombra: la razón k dice cuántas veces crece o se achica la figura. Mayor que uno agranda, menor que uno achica, y cada largo y coordenada desde el centro se multiplican por k.",
      visual: {
        type: "list",
        title: "La Linterna y la Sombra",
        items: ["🔦 Agranda o achica desde un centro sin deformar.", "✖️ Multiplica cada lado y coordenada por k.", "🔼 k > 1 agranda · 🔽 0 < k < 1 achica."],
      },
    },
  ],
};
