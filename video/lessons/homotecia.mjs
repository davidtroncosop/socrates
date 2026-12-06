// Metáfora: La Linterna y la Sombra — desde un centro, k agranda o achica sin deformar: multiplica cada medida por k.
const tri = (k) => [[1 * k, 1 * k], [3 * k, 1 * k], [1 * k, 2 * k]];

export default {
  id: "homotecia",
  title: "Homotecia",
  grade: "1° Medio",
  beats: [
    {
      say: "Enciende una linterna frente a una figura de cartón y mira su sombra en la pared: al acercarla o alejarla, la sombra crece o se achica sin deformarse jamás. Eso es una homotecia.",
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
      say: "Con razón tres, la sombra mide el triple: un lado de cuatro centímetros pasa a medir doce. Ojo: siempre se multiplica por ka, nunca se suma.",
      visual: { type: "lines", lines: ["k = 3", "4 cm · 3 = {{12 cm}}"] },
      eq: "",
    },
    {
      say: "Y si la razón es menor que uno, como un medio, la sombra se achica a la mitad: diez centímetros pasan a cinco.",
      visual: { type: "lines", lines: ["k = 1/2", "10 cm · 1/2 = {{5 cm}}"] },
    },
    {
      say: "Recuerda la linterna y la sombra: desde un centro, la razón ka agranda o achica sin deformar; multiplica cada medida por ka, mayor que uno agranda y menor que uno achica.",
      visual: {
        type: "list",
        title: "La Linterna y la Sombra",
        items: ["🔦 Agranda o achica desde un centro sin deformar.", "✖️ Multiplica cada lado y coordenada por k.", "🔼 k > 1 agranda · 🔽 0 < k < 1 achica."],
      },
    },
  ],
};
