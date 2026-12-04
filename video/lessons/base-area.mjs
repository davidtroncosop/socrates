// Metáfora: El Piso de Baldosas — área es cuántas baldosas de 1×1 caben: filas por columnas.
export default {
  id: "base-area",
  title: "Área con cuadraditos",
  grade: "6° Básico",
  beats: [
    {
      say: "Medir el área de una figura es preguntar cuántas baldosas cuadradas de uno por uno caben adentro cubriendo todo el piso sin dejar espacios.",
      visual: {
        type: "shape",
        kind: "rect",
        base: 7,
        height: 4,
        grid: true,
        labels: { base: "7 columnas", height: "4 filas" },
      },
      eq: "Área = filas × columnas",
    },
    {
      say: "En vez de contar las baldosas una por una, mira las filas y columnas: aquí hay cuatro filas de siete cuadraditos cada una. Cuatro por siete da veintiocho centímetros cuadrados.",
      visual: {
        type: "lines",
        lines: [
          "Rectángulo de 7 por 4:",
          "Área = 7 · 4 = {{28 cm²}}",
        ],
      },
      eq: "7 · 4 = {{28 cm²}}",
    },
    {
      say: "Si ya conoces el área y uno de los lados, haces el camino al revés dividiendo. Por ejemplo, si el piso tiene treinta y cinco cuadraditos y la base mide siete, treinta y cinco dividido en siete da altura cinco.",
      visual: {
        type: "lines",
        lines: [
          "Área = 35 cm²  ·  base = 7 cm",
          "altura = 35 ÷ 7 = {{5 cm}}",
        ],
      },
      eq: "altura = Área ÷ base = {{5 cm}}",
    },
    {
      say: "Y si la figura tiene forma de ele, simplemente córtala en dos rectángulos separados, calcula el área de cada uno y suma los dos resultados.",
      visual: {
        type: "lines",
        lines: [
          "Figura en L = Rectángulo 1 + Rectángulo 2",
          "(5 · 3) + (4 · 2) = 15 + 8 = {{23 cm²}}",
        ],
      },
      eq: "15 + 8 = {{23 cm²}}",
    },
    {
      say: "Recuerda el piso de baldosas: el perímetro mide el borde de afuera, pero el área cuenta las baldosas de adentro multiplicando largo por ancho.",
      visual: {
        type: "list",
        title: "El Piso de Baldosas",
        items: [
          "📦 Área del rectángulo = base × altura (baldosas de 1 × 1).",
          "➗ Si falta un lado: divide el área por el lado conocido.",
          "➕ En figuras en L, parte en 2 rectángulos y suma sus áreas.",
        ],
      },
      eq: "",
    },
  ],
};
