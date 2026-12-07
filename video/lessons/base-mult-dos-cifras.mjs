// Metáfora: El Rectángulo en Cuatro Piezas — parte ambos factores en decenas y
// unidades sobre losas 3D para entender el porqué del algoritmo tradicional.
export default {
  id: "base-mult-dos-cifras",
  title: "Multiplicar por dos cifras",
  grade: "6° Básico",
  beats: [
    {
      say: "Multiplicar veintiséis por trece es medir el área de un rectángulo de veintiséis por trece. Para hacerlo fácil, partimos ambos lados en decenas y unidades: veinte más seis por diez más tres, formando cuatro piezas.",
      visual: {
        type: "blocks3d",
        mode: "regions",
        cols: ["20", "+ 6"],
        rows: ["10", "+ 3"],
        cells: ["200", "60", "60", "18"],
        colRatios: [0.68, 0.32],
        rowRatios: [0.68, 0.32],
      },
      eq: "26 · 13 = (20 + 6)(10 + 3)",
    },
    {
      say: "Mira la fila de arriba, donde multiplicas por diez: veinte por diez es doscientos y seis por diez es sesenta. Esa franja completa vale doscientos sesenta, que es veintiséis por diez.",
      visual: {
        type: "blocks3d",
        mode: "regions",
        cols: ["20", "+ 6"],
        rows: ["10", "+ 3"],
        cells: ["20 · 10 = 200", "6 · 10 = 60", "60", "18"],
        highlightCell: 0,
        colRatios: [0.68, 0.32],
        rowRatios: [0.68, 0.32],
        total: "Franja de arriba: 200 + 60 = 260",
      },
      eq: "26 · 10 = {{260}}",
    },
    {
      say: "Ahora mira la fila de abajo, donde multiplicas por tres: veinte por tres es sesenta y seis por tres es dieciocho. Esa franja vale setenta y ocho. Al sumar las cuatro piezas obtienes trescientos treinta y ocho.",
      visual: {
        type: "blocks3d",
        mode: "regions",
        cols: ["20", "+ 6"],
        rows: ["10", "+ 3"],
        cells: ["200", "60", "20 · 3 = 60", "6 · 3 = 18"],
        highlightCell: 3,
        colRatios: [0.68, 0.32],
        rowRatios: [0.68, 0.32],
        total: "260 + 78 = 338",
      },
      eq: "26 · 13 = 260 + 78 = {{338}}",
    },
    {
      say: "Probemos otro en la misma grilla: catorce por dieciséis es diez más cuatro por diez más seis. Las cuatro losas valen cien, cuarenta, sesenta y veinticuatro; sumadas dan doscientos veinticuatro.",
      visual: {
        type: "blocks3d",
        mode: "regions",
        cols: ["10", "+ 4"],
        rows: ["10", "+ 6"],
        cells: ["100", "40", "60", "24"],
        colRatios: [0.62, 0.38],
        rowRatios: [0.62, 0.38],
        total: "100 + 40 + 60 + 24 = 224",
      },
      eq: "14 · 16 = {{224}}",
    },
    {
      say: "El algoritmo vertical del cuaderno hace exactamente las mismas dos franjas: primero escribes veintiséis por tres, setenta y ocho; debajo escribes veintiséis por diez, doscientos sesenta con su cero al final, y sumas.",
      visual: {
        type: "lines",
        lines: ["   26 × 13", "    78   ← 26 · 3", "+ 260   ← 26 · 10 (lleva 0)", "  {{338}}"],
      },
      eq: "",
    },
    {
      say: "Recuerda el rectángulo en cuatro piezas: separa decenas y unidades, calcula cada pieza fácil, jamás olvides el cero de la franja de decenas y suma todo al final.",
      visual: {
        type: "list",
        title: "El Rectángulo en Cuatro Piezas",
        items: [
          "🧱 Parte los números en decenas y unidades: 26 = 20 + 6.",
          "✖️ Multiplica cada pieza por separado.",
          "0️⃣ La fila de las decenas lleva un cero al final (× 10).",
          "➕ Suma todas las piezas para obtener el total.",
        ],
      },
    },
  ],
};
