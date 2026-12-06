// Metáfora: La Flecha del Viaje — para sumar vectores, suma x con x e y con y: cola en punta.
const plane = (more) => ({ type: "plane", min: -2, max: 8, ...more });

export default {
  id: "vectores",
  title: "Vectores",
  grade: "2° Medio",
  beats: [
    {
      say: "Imagina un viaje en un mapa dibujado como una flecha: te indica cuánto caminar de lado y cuánto subir. La flecha dos, tres dice: avanza dos cuadras en equis y sube tres en ye.",
      visual: plane({ vector: [[0, 0], [2, 3]], points: [[0, 0, "inicio"], [2, 3]] }),
      eq: "(2, 3)",
    },
    {
      say: "Para sumar dos viajes seguidos, pon la cola de la segunda flecha justo en la punta de la primera. Después de dos, tres, sigues con cuatro, menos uno.",
      visual: plane({ vector: [[2, 3], [4, -1]], points: [[2, 3], [6, 2]] }),
      eq: "(2, 3) + (4, −1)",
    },
    {
      say: "Llegas al destino seis, dos. En números es directo: suma equis con equis y ye con ye, nunca las mezcles: dos más cuatro da seis, y tres menos uno da dos.",
      eq: "(2 + 4, 3 − 1) = (6, 2)",
    },
    {
      say: "La distancia en línea recta del viaje se llama módulo. La flecha tres, cuatro forma un triángulo rectángulo, así que su largo sale por Pitágoras: raíz de nueve más dieciséis, cinco.",
      visual: plane({ vector: [[0, 0], [3, 4]], walk: [3, 4], points: [[0, 0, ""], [3, 4]] }),
      eq: "|(3, 4)| = √(9 + 16) = 5",
    },
    {
      say: "Y multiplicar un viaje por tres estira la flecha tres veces en la misma dirección: multiplicas cada componente por tres.",
      visual: { type: "lines", lines: ["3 · (2, −1)", "= (6, {{−3}})"] },
      eq: "",
    },
    {
      say: "Recuerda la flecha del viaje: para sumar vectores pon cola en punta y suma equis con equis y ye con ye; calcula el largo con Pitágoras, y multiplicar por un número estira ambas componentes.",
      visual: {
        type: "list",
        title: "La Flecha del Viaje",
        items: ["➡️ Suma (cola en punta): x con x, y con y.", "📏 Módulo (largo): √(a² + b²).", "✖️ Escalar: k · (a, b) = (ka, kb)."],
      },
    },
  ],
};
