// Metáfora: El Detective de Saltos — mira cuánto salta de un número al siguiente: ese salto es la pista de la regla.
export default {
  id: "base-patrones",
  title: "Patrones numéricos",
  grade: "6° Básico",
  beats: [
    {
      say: "Un patrón numérico es una fila ordenada de números que siempre sigue la misma regla. Para descubrirla conviértete en un detective de saltos: mira cuánto cambia de un número al siguiente y comprueba si ese salto se repite en toda la fila.",
      visual: {
        type: "numberline",
        min: 0,
        max: 24,
        every: 4,
        arrows: [
          { from: 4, to: 10, label: "+6", color: "#145ce6", row: 0 },
          { from: 10, to: 16, label: "+6", color: "#145ce6", row: 0 },
          { from: 16, to: 22, label: "+6 → 22", color: "#047857", row: 0 },
        ],
      },
      eq: "4, 10, 16, {{22}}   (regla: +6)",
    },
    {
      say: "Los saltos pueden sumar, restar o multiplicar. Si los números bajan de siete en siete, resta siete en cada paso; si se triplican, multiplica por tres. Ojo: revisa siempre al menos dos saltos seguidos, porque mirar solo el primero puede engañarte.",
      visual: {
        type: "numberline",
        min: 25,
        max: 55,
        every: 5,
        arrows: [
          { from: 50, to: 43, label: "−7", color: "#dc2626", row: 0 },
          { from: 43, to: 36, label: "−7", color: "#dc2626", row: 0 },
          { from: 36, to: 29, label: "−7 → 29", color: "#047857", row: 0 },
        ],
      },
      eq: "50, 43, 36, {{29}} (−7)  ·  3, 9, 27, {{81}} (×3)",
    },
    {
      say: "¿Y si te piden un término lejano, como la posición ocho en la secuencia cuatro, ocho, doce? Cuidado con la trampa de los saltos: como ya partes parado en la posición uno, para llegar a la posición ocho das siete saltos, nunca ocho. Cuatro más siete por cuatro da treinta y dos.",
      visual: {
        type: "lines",
        lines: [
          "Secuencia: 4, 8, 12, … (salto = +4)",
          "Posición 8 = inicio + [[7]] saltos  (⚠️ n − 1, no 8)",
          "= 4 + 7 · 4 = {{32}}",
        ],
      },
      eq: "Posición n = primero + (n − 1) · salto",
    },
    {
      say: "Recuerda al detective de saltos: busca qué operación une cada par vecino, comprueba al menos dos saltos para no caer en trampas, y para una posición lejana da siempre ene menos un saltos desde el primero.",
      visual: {
        type: "list",
        title: "El Detective de Saltos",
        items: [
          "🔦 Calcula el salto entre vecinos (+, − o ×).",
          "⚠️ Comprueba la regla en al menos 2 saltos seguidos.",
          "🪜 Posición n: primero + (n − 1) × salto (ya partes en el 1.°).",
        ],
      },
      eq: "",
    },
  ],
};
