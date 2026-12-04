// Metáfora: El Detective de Saltos — mira cuánto salta de un número al siguiente: ese salto es la pista de la regla.
export default {
  id: "base-patrones",
  title: "Patrones numéricos",
  grade: "6° Básico",
  beats: [
    {
      say: "Para resolver cualquier patrón numérico conviértete en un detective de saltos: mira cuánto cambia de un número al siguiente y comprueba si ese mismo salto se repite en toda la fila.",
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
      say: "Los saltos pueden sumar, restar o multiplicar. Si los números bajan siempre en siete, resta siete; si se triplican en cada paso, multiplica por tres.",
      visual: {
        type: "lines",
        lines: [
          "Resta constante:  50, 43, 36, {{29}}   (−7)",
          "Multiplicación:  3, 9, 27, {{81}}   (× 3)",
        ],
      },
      eq: "Comprueba siempre la regla en al menos 2 saltos",
    },
    {
      say: "¿Y si te piden un término lejano, como la posición ocho en la secuencia cuatro, ocho, doce? Para llegar a la posición ocho das siete saltos desde el primero: cuatro más siete por cuatro, treinta y dos.",
      visual: {
        type: "lines",
        lines: [
          "Secuencia: 4, 8, 12, … (salto = +4)",
          "Posición 8 = inicio + 7 saltos",
          "= 4 + 7 · 4 = {{32}}",
        ],
      },
      eq: "Posición n = primero + (n − 1) · salto",
    },
    {
      say: "Recuerda al detective de saltos: busca qué operación une cada par consecutivo, verifícala en todos los números, y usa saltos repetidos para encontrar posiciones lejanas.",
      visual: {
        type: "list",
        title: "El Detective de Saltos",
        items: [
          "🔦 Calcula el salto entre vecinos (+, − o ×).",
          "🎯 Verifica que la misma regla funcione en toda la secuencia.",
          "🪜 Posición n (salto constante): primero + (n − 1) × salto.",
        ],
      },
      eq: "",
    },
  ],
};
