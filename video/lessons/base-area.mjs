// Metáfora: El Piso de Baldosas — área es cuántas baldosas de 1×1 caben adentro: filas por columnas.
export default {
  id: "base-area",
  title: "Área con cuadraditos",
  grade: "6° Básico",
  beats: [
    {
      say: "El área es la medida de toda la superficie interior de una figura: cuántas baldosas cuadradas de uno por uno caben adentro cubriendo todo el piso sin dejar espacios. Ojo con la trampa clásica: el perímetro mide la cerca de afuera, pero el área cuenta las baldosas de adentro.",
      visual: {
        type: "shape",
        kind: "rect",
        base: 7,
        height: 4,
        grid: true,
        labels: { base: "7 columnas", height: "4 filas" },
      },
      eq: "Área = filas × columnas   (adentro, en cm²)",
    },
    {
      say: "En vez de contar las baldosas una por una, multiplica filas por columnas: cuatro filas de siete cuadraditos dan cuatro por siete, veintiocho centímetros cuadrados. Cuidado: nunca sumes los lados si te piden área; sumar los lados da perímetro.",
      visual: {
        type: "lines",
        lines: [
          "Rectángulo de 7 por 4:",
          "Área = 7 · 4 = {{28 cm²}}   (⚠️ sumar da perímetro, no área)",
        ],
      },
      eq: "7 · 4 = {{28 cm²}}",
    },
    {
      say: "Si ya conoces el área y uno de los lados, haz el camino al revés dividiendo. En un piso de treinta y cinco baldosas con base siete, treinta y cinco dividido en siete revela una altura de cinco centímetros.",
      visual: {
        type: "shape",
        kind: "rect",
        base: 7,
        height: 5,
        grid: true,
        labels: { base: "7 cm", height: "35 ÷ 7 = 5 cm" },
      },
      eq: "altura = Área ÷ base = 35 ÷ 7 = {{5 cm}}",
    },
    {
      say: "Y si la figura tiene forma de ele, córtala en dos rectángulos separados, calcula las baldosas de cada uno y suma los dos resultados.",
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
      say: "Recuerda el piso de baldosas: el perímetro es la cerca del borde, pero el área cuenta las baldosas de adentro multiplicando base por altura; si falta un lado divide, y si tiene forma de ele pártela en rectángulos.",
      visual: {
        type: "list",
        title: "El Piso de Baldosas",
        items: [
          "📦 Área = baldosas de adentro (base × altura, en cm²).",
          "⚠️ No confundas área (multiplicar) con perímetro (sumar el borde).",
          "➗ Si falta un lado: divide el área por el lado conocido.",
          "➕ En figuras en L, parte en 2 rectángulos y suma sus áreas.",
        ],
      },
      eq: "",
    },
  ],
};
