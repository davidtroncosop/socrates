// Metáfora: Las Vías y la Esquina — paralelas son vías de tren; perpendiculares se cruzan en esquina de 90°.
export default {
  id: "base-paralelas",
  title: "Paralelas y perpendiculares",
  grade: "6° Básico",
  beats: [
    {
      say: "Dos rectas son paralelas cuando mantienen siempre exactamente la misma distancia y jamás se cruzan, por más que las alargues. Imagina el truco de las vías de un tren: van lado a lado como dos rieles que nunca se tocan. En un rectángulo, el lado de arriba es paralelo al de abajo, y el izquierdo es paralelo al derecho.",
      visual: {
        type: "shape",
        kind: "rect",
        base: 6,
        height: 3,
        labels: { base: "arriba y abajo son paralelas", height: "izquierda y derecha paralelas" },
      },
      eq: "Paralelas (∥): como vías de tren, nunca se cruzan",
    },
    {
      say: "En cambio, dos rectas son perpendiculares cuando se cruzan formando exactamente una esquina de cuaderno, es decir un ángulo recto de noventa grados.",
      visual: {
        type: "angles",
        kind: "cross",
        a: 90,
        labels: ["90°", "90°", "90°", "90°"],
      },
      eq: "Perpendiculares (⊥): se cruzan justo en {{90°}}",
    },
    {
      say: "Ojo con la trampa más común: no toda cruz es perpendicular. Si dos rectas se cortan formando un ángulo de cincuenta grados, se cruzan pero no son perpendiculares; todavía les faltan noventa menos cincuenta, cuarenta grados, para llegar a la esquina exacta de noventa.",
      visual: {
        type: "lines",
        lines: [
          "⚠️ Cruz de 50° NO es perpendicular (le faltan 90° − 50° = {{40°}})",
          "Rectángulo: 2 pares de lados paralelos y 4 esquinas de 90°",
          "En un prisma, las 4 aristas verticales son paralelas entre sí",
        ],
      },
      eq: "90° − 50° = {{40°}} para ser perpendiculares",
    },
    {
      say: "Recuerda las vías y la esquina: paralelas son vías de tren que jamás se juntan, perpendiculares forman una esquina exacta de noventa grados como tu cuaderno, y cuidado: si se cruzan con otro ángulo, no son perpendiculares.",
      visual: {
        type: "list",
        title: "Las Vías y la Esquina",
        items: [
          "🚆 Paralelas (∥): misma distancia siempre, jamás se cruzan.",
          "📐 Perpendiculares (⊥): se cruzan formando exactamente 90°.",
          "⚠️ Si se cruzan pero el ángulo no es 90°, NO son perpendiculares.",
        ],
      },
      eq: "",
    },
  ],
};
