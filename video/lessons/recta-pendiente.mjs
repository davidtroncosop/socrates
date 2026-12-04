// Metáfora: La Escalera de la Pendiente — cuánto subes dividido por cuánto avanzas en cada escalón.
export default {
  id: "recta-pendiente",
  title: "Pendiente y ecuación de la recta",
  grade: "1° Medio",
  beats: [
    {
      say: "Para medir qué tan empinada es una recta entre dos puntos, dibuja un escalón: cuánto subes en vertical dividido por cuánto avanzas hacia la derecha.",
      visual: {
        type: "plane",
        min: 0,
        max: 7,
        line: [2, 1],
        points: [
          [1, 3, "A(1, 3)", "#145ce6"],
          [3, 7, "B(3, 7)", "#047857"],
        ],
        vector: [[1, 3], [2, 4]],
      },
      eq: "m = (y₂ − y₁) ÷ (x₂ − x₁)",
    },
    {
      say: "De A en uno coma tres hasta B en tres coma siete, subimos cuatro unidades y avanzamos dos: cuatro dividido en dos da pendiente igual a dos.",
      visual: {
        type: "lines",
        lines: [
          "Sube Δy = 7 − 3 = [[4]]",
          "Avanza Δx = 3 − 1 = [[2]]",
          "Pendiente m = 4 ÷ 2 = {{2}}",
        ],
      },
      eq: "m = 4 ÷ 2 = {{2}}",
    },
    {
      say: "Si la recta sube hacia la derecha, la pendiente es positiva. Si baja hacia la derecha, la pendiente es negativa. Y si es totalmente horizontal, la pendiente vale cero.",
      visual: {
        type: "cards",
        items: [
          { icon: "📈", title: "m > 0", text: "Sube hacia la derecha" },
          { icon: "📉", title: "m < 0", text: "Baja hacia la derecha" },
          { icon: "📏", title: "m = 0", text: "Recta horizontal" },
        ],
      },
      eq: "",
    },
    {
      say: "Con la pendiente lista, reemplaza cualquiera de los puntos en ye igual a eme equis más ene para descubrir el corte con el eje vertical: con uno coma tres, tres igual dos por uno más ene, así que ene vale uno.",
      visual: {
        type: "lines",
        lines: [
          "y = 2x + n  pasa por (1, 3)",
          "3 = 2 · 1 + n  →  n = {{1}}",
          "Ecuación:  {{y = 2x + 1}}",
        ],
      },
      eq: "y = {{2x + 1}}",
    },
    {
      say: "Recuerda la escalera de la pendiente: divide siempre lo que subes por lo que avanzas, y luego usa un punto de la recta para hallar el valor de ene.",
      visual: {
        type: "list",
        title: "La Escalera de la Pendiente",
        items: [
          "🪜 Pendiente m = (y₂ − y₁) ÷ (x₂ − x₁) (subida ÷ avance).",
          "📈 Positiva sube, negativa baja, cero es horizontal.",
          "🎯 Reemplaza un punto en y = mx + n para encontrar n.",
        ],
      },
      eq: "",
    },
  ],
};
