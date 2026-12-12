// Metáfora: El Rectángulo en Cuatro Piezas — parte ambos factores en decenas y unidades para entender el cero del algoritmo.
export default {
  id: "base-mult-dos-cifras",
  title: "Multiplicar por dos cifras",
  grade: "6° Básico",
  beats: [
    {
      say: "Multiplicar por dos cifras significa calcular el área de un rectángulo grande partiéndolo en cuatro piezas fáciles. Para veintiséis por trece, separa ambos números en decenas y unidades: veinte más seis por diez más tres.",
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
      say: "Mira la franja de arriba, donde multiplicas por la decena diez: veinte por diez es doscientos y seis por diez es sesenta. Esa franja completa vale doscientos sesenta, que es veintiséis por diez.",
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
      say: "Ahora mira la franja de abajo, donde multiplicas por las unidades, tres: veinte por tres es sesenta y seis por tres es dieciocho, en total setenta y ocho. Al sumar las dos franjas obtienes trescientos treinta y ocho.",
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
      say: "El algoritmo vertical del cuaderno suma exactamente las mismas dos franjas: primero veintiséis por tres, setenta y ocho; debajo veintiséis por diez, doscientos sesenta. Ojo con la trampa más frecuente: jamás olvides el cero guardalugar de la segunda fila, porque estás multiplicando por diez, no por uno.",
      visual: {
        type: "lines",
        lines: ["   26 × 13", "    78   ← 26 · 3", "+ 26[[0]]   ← 26 · 10 (⚠️ cero obligatorio)", "  {{338}}"],
      },
      eq: "⚠️ 2.ª fila siempre lleva 0 al final",
    },
    {
      say: "Recuerda el rectángulo en cuatro piezas: separa decenas y unidades, multiplica cada pieza fácil, pon siempre el cero guardalugar en la fila de las decenas y suma todo al final.",
      visual: {
        type: "list",
        title: "El Rectángulo en Cuatro Piezas",
        items: [
          "🧱 Parte cada número en decenas y unidades: 26 = 20 + 6.",
          "✖️ Calcula las 4 piezas y súmalas.",
          "⚠️ En el algoritmo vertical, la 2.ª fila siempre lleva 0 (es × 10).",
        ],
      },
    },
  ],
};
