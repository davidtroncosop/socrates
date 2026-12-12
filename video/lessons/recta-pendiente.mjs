// Metáfora: La Escalera de la Pendiente — «subo sobre avanzo» (Δy ÷ Δx) y corte n con el eje vertical.
export default {
  id: "recta-pendiente",
  title: "Pendiente y ecuación de la recta",
  grade: "1° Medio",
  beats: [
    {
      say: "La pendiente, llamada eme, es el número que mide qué tan inclinada está una recta. Para calcularla entre dos puntos, piensa en una escalera y recuerda la frase: subo sobre avanzo. Arriba va el cambio vertical en ye, y abajo el cambio horizontal en equis.",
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
      eq: "m = subo ÷ avanzo = (y₂ − y₁) ÷ (x₂ − x₁)",
    },
    {
      say: "De A en uno coma tres hasta B en tres coma siete, subimos cuatro unidades en ye y avanzamos dos en equis: cuatro dividido en dos da pendiente igual a dos. Ojo con la trampa más común: nunca pongas equis arriba; el ascensor en ye siempre va arriba del pasillo en equis.",
      visual: {
        type: "lines",
        lines: [
          "Subo Δy = 7 − 3 = [[4]]  (arriba)",
          "Avanzo Δx = 3 − 1 = [[2]]  (abajo)",
          "Pendiente m = 4 ÷ 2 = {{2}}   (⚠️ nunca Δx ÷ Δy)",
        ],
      },
      eq: "m = 4 ÷ 2 = {{2}}",
    },
    {
      say: "Mira la recta siempre de izquierda a derecha, como cuando lees: si sube hacia la derecha la pendiente es positiva, si baja hacia la derecha es negativa, y si queda completamente plana horizontal la pendiente vale cero.",
      visual: {
        type: "plane",
        min: 0,
        max: 7,
        lines: [
          [1, 1, "#047857"],
          [-1, 6, "#dc2626"],
          [0, 3.5, "#64748b"],
        ],
      },
      eq: "📈 m > 0 sube  ·  📉 m < 0 baja  ·  📏 m = 0 plana",
    },
    {
      say: "Toda recta se escribe como ye igual a eme equis más ene, donde ene es el coeficiente de posición: el punto donde la recta corta el eje vertical. Con pendiente dos y el punto uno coma tres, reemplazamos: tres igual dos por uno más ene, así que ene vale uno.",
      visual: {
        type: "lines",
        lines: [
          "y = mx + n   (m = pendiente, n = corte con eje y)",
          "3 = 2 · 1 + n  →  n = {{1}}",
          "Ecuación:  {{y = 2x + 1}}",
        ],
      },
      eq: "y = {{2x + 1}}",
    },
    {
      say: "Recuerda la escalera de la pendiente: di siempre subo sobre avanzo para no invertir la fracción, lee la inclinación de izquierda a derecha y usa un punto en ye igual eme equis más ene para hallar el corte ene.",
      visual: {
        type: "list",
        title: "La Escalera de la Pendiente",
        items: [
          "🪜 Subo sobre avanzo: m = (y₂ − y₁) ÷ (x₂ − x₁) (ye siempre arriba).",
          "👀 De izquierda a derecha: sube (+), baja (−), plana (0).",
          "🎯 Reemplaza un punto en y = mx + n para encontrar n.",
        ],
      },
      eq: "",
    },
  ],
};
