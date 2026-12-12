// Metáfora: Los Tres Destinos de Dos Rectas — se cruzan (1), son paralelas (0) o son la misma (∞).
export default {
  id: "sistemas-metodos",
  title: "Sistemas: métodos y cantidad de soluciones",
  grade: "1° Medio",
  beats: [
    {
      say: "Un sistema de dos ecuaciones lineales consiste en buscar el punto equis coma ye que cumple las dos rectas al mismo tiempo. En el plano, dos rectas solo tienen tres destinos posibles: primero, si tienen distinta pendiente, se cruzan en un único punto y hay una sola solución.",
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
      eq: "1 solución: rectas que se cruzan en (x, y)",
    },
    {
      say: "Segundo destino: misma pendiente pero distinto corte, como dos calles paralelas que nunca se tocan, cero soluciones. Tercer destino: una ecuación es múltiplo exacto de la otra, son la misma recta encimada y tienen infinitas soluciones.",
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
      say: "¿Cómo elegir en dos segundos el método más rápido? Usa esta regla: si una letra ya viene despejada sola, usa sustitución y enchúfala directo en la otra ecuación. Aquí ye vale dos equis más uno: al sustituir queda tres equis igual nueve, equis igual tres y ye igual siete.",
      visual: {
        type: "lines",
        lines: [
          "¿Letra sola? → Sustitución:  y = 2x + 1   y   x + y = 10",
          "Enchufa y:  x + (2x + 1) = 10  →  3x = 9",
          "x = {{3}},   y = 2(3) + 1 = {{7}}",
        ],
      },
      eq: "Sustitución: x = {{3}}, y = {{7}}",
    },
    {
      say: "En cambio, si las dos ecuaciones vienen alineadas en columnas de equis y ye, usa reducción: suma o resta las ecuaciones para eliminar una letra de golpe. Ojo con la trampa más frecuente: cuando encuentres equis, el ejercicio todavía no termina; siempre vuelve a reemplazar para hallar ye.",
      visual: {
        type: "lines",
        lines: [
          "¿En columnas? → Reducción:",
          "  x + y = 9   y   + (x − y = 3)",
          "  2x = 12  →  x = {{6}}   ⚠️ falta y: y = {{3}}",
        ],
      },
      eq: "⚠️ Siempre entrega el par completo (x, y)",
    },
    {
      say: "Recuerda los tres destinos de dos rectas y el selector de método: cruce da una solución, paralelas cero y misma recta infinitas; con letra sola usa sustitución, en columnas usa reducción, y nunca olvides hallar la segunda incógnita.",
      visual: {
        type: "list",
        title: "Los Tres Destinos de Dos Rectas",
        items: [
          "🎯 1 solución: se cruzan · 🚫 0: paralelas · 🔁 ∞: misma recta.",
          "🔌 Letra despejada → Sustitución · 📊 En columnas → Reducción.",
          "⚠️ Al hallar x, vuelve a reemplazar para encontrar y.",
        ],
      },
      eq: "",
    },
  ],
};
