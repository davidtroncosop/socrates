// Metáfora: Mismo Cerco, Distinto Jardín — con la misma reja, el rectángulo más cuadrado encierra la mayor área.
export default {
  id: "base-rectangulos-disenar",
  title: "Diseñar rectángulos",
  grade: "6° Básico",
  beats: [
    {
      say: "Imagina que tienes una reja de dieciséis metros para cercar un jardín rectangular. Como el perímetro son dos largos más dos anchos, un largo más un ancho siempre suman la mitad: ocho metros.",
      visual: {
        type: "shape",
        kind: "rect",
        base: 7,
        height: 1,
        grid: true,
        labels: { base: "largo = 7 m", height: "ancho = 1 m" },
      },
      eq: "Perímetro = 16 m  →  largo + ancho = 8  ·  Área = 7 m²",
    },
    {
      say: "Ahora dobla esa misma reja de dieciséis metros para armar un cuadrado de cuatro por cuatro. Sigue usando exactamente los mismos dieciséis metros de cerco, pero el área salta de siete a dieciséis metros cuadrados. Ojo con la trampa: nunca creas que dos rectángulos con el mismo perímetro tienen igual área, ni hagas que largo más ancho sume el perímetro entero en vez de la mitad.",
      visual: {
        type: "shape",
        kind: "rect",
        base: 4,
        height: 4,
        grid: true,
        labels: { base: "largo = 4 m", height: "ancho = 4 m" },
      },
      eq: "Mismo perímetro 16 m  ⇒  Área máxima = {{16 m²}}",
    },
    {
      say: "Esta es la regla de oro: con el mismo perímetro, cuanto más parecido a un cuadrado sea el rectángulo, mayor área encierra. Si el perímetro es veinticuatro, cada lado del cuadrado mide seis y el área máxima es treinta y seis.",
      visual: {
        type: "lines",
        lines: [
          "Perímetro = 24 cm  →  lado cuadrado = 24 ÷ 4 = [[6 cm]]",
          "Mayor área posible = 6 · 6 = {{36 cm²}}",
        ],
      },
      eq: "Cuadrado maximiza el área",
    },
    {
      say: "Y si en vez de perímetro fijo te dan el área fija, como veinticuatro centímetros cuadrados, busca pares de divisores: uno por veinticuatro, dos por doce, tres por ocho y cuatro por seis.",
      visual: {
        type: "lines",
        lines: [
          "Rectángulos enteros de área 24 cm²:",
          "1×24 · 2×12 · 3×8 · 4×6  →  {{4 rectángulos}}",
        ],
      },
      eq: "Área fija → busca pares de divisores",
    },
    {
      say: "Recuerda: mismo cerco, distinto jardín. Igual perímetro no significa igual área; el rectángulo más cuadrado siempre es el más grande por dentro.",
      visual: {
        type: "list",
        title: "Mismo Cerco, Distinto Jardín",
        items: [
          "📏 Con perímetro P: largo + ancho = P ÷ 2.",
          "📦 El mayor área posible con perímetro fijo es el cuadrado (lado = P ÷ 4).",
          "➗ Con área fija, busca los pares de números que multiplicados dan esa área.",
          "⚠️ Trampa: igual perímetro NO implica igual área, y largo + ancho es P ÷ 2, nunca P.",
        ],
      },
      eq: "",
    },
  ],
};
