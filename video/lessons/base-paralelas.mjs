// Metáfora: Las Vías y la Esquina — paralelas son vías de tren; perpendiculares se cruzan en esquina de 90°.
export default {
  id: "base-paralelas",
  title: "Paralelas y perpendiculares",
  grade: "6° Básico",
  beats: [
    {
      say: "Mira dos líneas en el espacio: si corren como vías de tren manteniendo siempre exactamente la misma distancia sin tocarse nunca, son rectas paralelas.",
      visual: {
        type: "shape",
        kind: "rect",
        base: 6,
        height: 3,
        labels: { base: "arriba y abajo son paralelas", height: "izquierda y derecha paralelas" },
      },
      eq: "Paralelas: nunca se cruzan",
    },
    {
      say: "En cambio, si dos rectas se cruzan formando exactamente una esquina de cuaderno, es decir noventa grados, son rectas perpendiculares.",
      visual: {
        type: "angles",
        kind: "cross",
        a: 90,
        labels: ["90°", "90°", "90°", "90°"],
      },
      eq: "Perpendiculares: se cruzan en {{90°}}",
    },
    {
      say: "Si dos rectas se cortan formando un ángulo de cincuenta grados, todavía no son perpendiculares: les faltan noventa menos cincuenta, cuarenta grados para llegar a la esquina exacta.",
      visual: {
        type: "lines",
        lines: [
          "Rectángulo: 2 pares de lados paralelos y 4 ángulos rectos",
          "En un prisma de base cuadrada, las 4 aristas de pie son paralelas entre sí",
          "Ángulo de 50° → falta 90° − 50° = {{40°}} para ser perpendiculares",
        ],
      },
      eq: "90° − 50° = {{40°}}",
    },
    {
      say: "Recuerda las vías y la esquina: paralelas son vías de tren que jamás se juntan, y perpendiculares se cortan justo en noventa grados como la esquina del cuaderno.",
      visual: {
        type: "list",
        title: "Las Vías y la Esquina",
        items: [
          "📏 Paralelas: mantienen la misma distancia y nunca se cruzan.",
          "📐 Perpendiculares: se cruzan formando un ángulo recto de 90°.",
          "📦 En un prisma, las otras aristas verticales son paralelas a cualquier arista de pie.",
        ],
      },
      eq: "",
    },
  ],
};
