// Metáfora: Dos Enjambres Frente a Frente — compara dónde está el centro, hacia dónde apunta y qué tan desparramado está.
export default {
  id: "nubes-comparar",
  title: "Comparar poblaciones con nubes de puntos",
  grade: "1° Medio",
  beats: [
    {
      say: "Una nube de puntos es un gráfico de dispersión que muestra la relación entre dos variables ubicando cada par de datos en el plano. Cuando comparas dos grupos, imagina dos enjambres de puntos frente a frente: el grupo azul y el grupo ámbar.",
      visual: {
        type: "plane",
        min: 0,
        max: 8,
        points: [
          [1, 2, "", "#145ce6"],
          [2, 3.2, "", "#145ce6"],
          [3, 4.1, "", "#145ce6"],
          [4, 5.3, "", "#145ce6"],
          [5, 6.2, "", "#145ce6"],
          [1, 5.5, "", "#d97706"],
          [2, 5.1, "", "#d97706"],
          [3, 4.4, "", "#d97706"],
          [4, 3.8, "", "#d97706"],
          [5, 3.1, "", "#d97706"],
        ],
        lines: [
          [1.05, 1.0, "#145ce6"],
          [-0.6, 6.2, "#d97706"],
        ],
      },
    },
    {
      say: "Lo primero es mirar la inclinación: si el enjambre sube hacia la derecha, la relación es positiva; si baja, es negativa. Y cuanto más empinada la recta, más rápido crece ye al aumentar equis.",
      visual: {
        type: "cards",
        items: [
          { icon: "📈", title: "Relación positiva", text: "Sube hacia la derecha · mayor pendiente = crece más rápido" },
          { icon: "📉", title: "Relación negativa", text: "Baja hacia la derecha · al subir x, baja y" },
        ],
      },
      eq: "",
    },
    {
      say: "También comparas el centro y qué tan apretado está cada enjambre. Ojo con la trampa: nunca confundas una relación fuerte con una recta más empinada; la fuerza depende de qué tan pegados están los puntos a la recta, no de su inclinación.",
      visual: {
        type: "plane",
        min: 0,
        max: 8,
        points: [
          [1, 2, "", "#145ce6"],
          [2, 3, "", "#145ce6"],
          [3, 4, "", "#145ce6"],
          [4, 5, "", "#145ce6"],
          [5, 6, "A: apretado", "#145ce6"],
          [1, 1.5, "", "#d97706"],
          [2, 5.2, "", "#d97706"],
          [3, 2.2, "", "#d97706"],
          [4, 6.1, "", "#d97706"],
          [5, 3.4, "B: disperso", "#d97706"],
        ],
        lines: [[1, 1, "#145ce6", true]],
      },
    },
    {
      say: "Para comparar numéricamente dos modelos en un mismo valor, evalúa cada recta. Si el grupo uno sigue ye igual a tres equis más uno y el grupo dos sigue ye igual a equis más cinco, en equis igual tres el primero da diez y el segundo da ocho: diferencia de dos.",
      visual: {
        type: "lines",
        lines: [
          "Grupo 1 (x = 3):  3·3 + 1 = [[10]]",
          "Grupo 2 (x = 3):  3 + 5 = [[8]]",
          "Diferencia: 10 − 8 = {{2}}",
        ],
      },
      eq: "10 − 8 = {{2}}",
    },
    {
      say: "Recuerda los dos enjambres frente a frente: compara siempre tres cosas: hacia dónde apunta cada nube, dónde está su centro y qué tan desparramados están sus puntos.",
      visual: {
        type: "list",
        title: "Dos Enjambres Frente a Frente",
        items: [
          "📈 Dirección: positiva (sube) vs negativa (baja) y cuál crece más rápido.",
          "🎯 Centro: compara promedios o predicciones en un mismo valor de x.",
          "🔦 Dispersión: puntos pegados a la recta = relación fuerte.",
          "⚠️ Ojo: relación fuerte significa puntos pegados, no recta más empinada.",
        ],
      },
      eq: "",
    },
  ],
};
