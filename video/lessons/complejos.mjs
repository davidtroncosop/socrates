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
      say: "Por eso se inventó i, el giro de noventa grados: multiplicar por i te gira noventa grados hacia arriba, y dos giros te dejan mirando atrás. Así nace su única regla: i al cuadrado es menos uno.",
      visual: { type: "lines", lines: ["i² = {{−1}}"] },
    },
    {
      say: "Un número complejo combina pasos reales e imaginarios: tres más dos i tiene parte real tres y parte imaginaria dos.",
      visual: { type: "lines", lines: ["3 + 2i", "real: [[3]]   imaginaria: [[2]]"] },
    },
    {
      say: "Para sumar, nunca mezcles direcciones distintas: junta reales con reales e imaginarios con imaginarios. Tres más dos i, más uno más cuatro i, da cuatro más seis i.",
      visual: { type: "lines", lines: ["(3 + 2i) + (1 + 4i)", "= (3 + 1) + (2 + 4)i", "= {{4 + 6i}}"] },
    },
    {
      say: "En el plano, tres más cuatro i avanza tres hacia el lado y gira noventa grados para subir cuatro. Su distancia al cero es el módulo: cinco, por Pitágoras.",
      visual: { type: "plane", max: 6, walk: [3, 4], points: [[0, 0, ""], [3, 4, "3 + 4i"]] },
      eq: "|3 + 4i| = √(9 + 16) = 5",
    },
    {
      say: "Recuerda el giro de noventa grados: multiplicar por i gira noventa grados y dos giros miran atrás, por eso i al cuadrado es menos uno. Suma reales con reales, imaginarios con imaginarios, y calcula el módulo con Pitágoras.",
      visual: {
        type: "list",
        title: "El Giro de 90°",
        items: ["🔄 Dos giros de 90°: i² = −1.", "➕ Real con real, imaginaria con imaginaria.", "📏 Módulo: √(a² + b²)."],
      },
      eq: "",
    },
  ],
};
