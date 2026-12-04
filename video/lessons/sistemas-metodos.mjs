// Metáfora: Los Tres Destinos de Dos Rectas — se cruzan (1), son paralelas (0) o son la misma (∞).
export default {
  id: "sistemas-metodos",
  title: "Sistemas: métodos y cantidad de soluciones",
  grade: "1° Medio",
  beats: [
    {
      say: "Un sistema de dos ecuaciones son dos rectas en el plano, y solo tienen tres destinos posibles. Primero: distintas pendientes, se cruzan en un único punto, una solución.",
      visual: {
        type: "plane",
        min: 0,
        max: 7,
        lines: [
          [1, 1, "#145ce6"],
          [-1, 5, "#d97706"],
        ],
        points: [[2, 3, "Cruce (2, 3)", "#047857"]],
      },
      eq: "1 solución: rectas que se cruzan",
    },
    {
      say: "Segundo destino: misma pendiente y distinto corte, corren paralelas para siempre sin tocarse jamás, ninguna solución. Tercer destino: son la misma recta repetida, infinitas soluciones.",
      visual: {
        type: "plane",
        min: 0,
        max: 7,
        lines: [
          [1, 1, "#145ce6"],
          [1, 4, "#dc2626"],
        ],
      },
      eq: "Paralelas = {{0 soluciones}}  ·  Misma recta = {{∞}}",
    },
    {
      say: "¿Cómo elegir el método más rápido? Si una letra ya viene despejada, usa sustitución: reemplázala directo en la otra ecuación.",
      visual: {
        type: "lines",
        lines: [
          "y = 2x + 1   y   x + y = 10",
          "Sustituye y:  x + (2x + 1) = 10",
          "3x = 9  →  x = {{3}},  y = {{7}}",
        ],
      },
      eq: "Sustitución: x = {{3}}, y = {{7}}",
    },
    {
      say: "Si las dos ecuaciones vienen ordenadas como columnas, usa reducción: suma o resta las ecuaciones para eliminar una letra de golpe.",
      visual: {
        type: "lines",
        lines: [
          "  x + y = 9",
          "+ x − y = 3",
          "  2x = 12  →  x = {{6}},  y = {{3}}",
        ],
      },
      eq: "Reducción: elimina una letra al sumar",
    },
    {
      say: "Recuerda los tres destinos de dos rectas: se cruzan en un punto, corren paralelas sin solución, o son la misma recta con infinitas soluciones.",
      visual: {
        type: "list",
        title: "Los Tres Destinos de Dos Rectas",
        items: [
          "🎯 1 solución: pendientes distintas (se cruzan en un punto).",
          "🚫 0 soluciones: paralelas (mismo lado en x,y pero distinto número libre).",
          "🔁 Infinitas soluciones: una ecuación es múltiplo exacto de la otra.",
        ],
      },
      eq: "",
    },
  ],
};
