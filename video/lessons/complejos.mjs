// Metáfora: El Giro de 90° — multiplicar por i gira 90°: dos giros miran atrás, por eso i² = −1.
export default {
  id: "complejos",
  title: "Números complejos",
  grade: "3° Medio",
  beats: [
    {
      say: "Imagina estar parado mirando hacia adelante y dar dos giros seguidos de noventa grados: quedas mirando exactamente hacia atrás, en menos uno. Ningún número real al cuadrado logra eso.",
      visual: { type: "lines", lines: ["1² = 1", "(−1)² = 1", "?² = −1"] },
    },
    {
      say: "Piensa en giros. Multiplicar por menos uno es dar media vuelta: el tres llega al menos tres, girando ciento ochenta grados.",
      visual: { type: "plane", min: -4, max: 4, points: [[3, 0, "3"], [-3, 0, "−3"]], vectors: [[[0, 0], [3, 0]], [[0, 0], [-3, 0], "result"]] },
      eq: "3 · (−1) = −3: giro de 180°",
    },
    {
      say: "El número i es un giro de solo noventa grados: lleva el tres hacia arriba, fuera de la recta. Si giras dos veces noventa, completas ciento ochenta y caes en el menos tres. Por eso i al cuadrado es menos uno, y por eso los complejos viven en un plano.",
      visual: { type: "plane", min: -4, max: 4, points: [[3, 0, "3"], [0, 3, "3i"], [-3, 0, "−3"]], vectors: [[[0, 0], [3, 0]], [[0, 0], [0, 3], "result"]], vector: [[0, 0], [-3, 0]] },
      eq: "i · i = i² = {{−1}}: dos giros de 90°",
    },
    {
      say: "Un número complejo combina pasos reales e imaginarios: tres más dos i tiene parte real tres y parte imaginaria dos.",
      visual: { type: "lines", lines: ["3 + 2i", "real: [[3]]   imaginaria: [[2]]"] },
    },
    {
      say: "Para sumar, junta como manzanas con manzanas y peras con peras: reales con reales, imaginarios con imaginarios. Seis más i, más dos más tres i, da ocho más cuatro i. Ojo con la trampa: nunca mezcles la parte real con la imaginaria ni creas que i al cuadrado vale uno.",
      visual: { type: "lines", lines: ["(6 + i) + (2 + 3i)", "= (6 + 2) + (1 + 3)i", "= {{8 + 4i}}"] },
    },
    {
      say: "Un complejo se dibuja como un punto: la parte real hacia el lado y la imaginaria hacia arriba. Su distancia al cero es el módulo: para seis más ocho i, diez, por Pitágoras.",
      visual: { type: "plane", min: -1, max: 10, walk: [6, 8], points: [[0, 0, ""], [6, 8, "6 + 8i"]] },
      eq: "|6 + 8i| = √(36 + 64) = {{10}}",
    },
    {
      say: "Recuerda el giro de noventa grados: multiplicar por i gira noventa grados y dos giros miran atrás, por eso i al cuadrado es menos uno. Suma reales con reales, imaginarios con imaginarios, y calcula el módulo con Pitágoras.",
      visual: {
        type: "list",
        title: "El Giro de 90°",
        items: ["🔄 Dos giros de 90°: i² = −1.", "➕ Real con real, imaginaria con imaginaria.", "📏 Módulo: √(a² + b²).", "⚠️ Nunca juntes parte real con imaginaria, y en el módulo usa b sin la i."],
      },
      eq: "",
    },
  ],
};
