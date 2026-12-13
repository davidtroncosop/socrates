// Metáfora: La Lluvia de Bolitas — cada bolita cae al azar, pero juntas forman campana porque el centro tiene más caminos.
export default {
  id: "galton",
  title: "Caminos al azar: el tablero de Galton",
  grade: "1° Medio",
  beats: [
    {
      say: "El tablero de Galton es un modelo de probabilidad con filas de clavos que muestra cómo muchos rebotes al azar forman una campana. Imagina una lluvia de bolitas cayendo sobre los clavos: en cada uno, cada bolita rebota al azar hacia la izquierda o hacia la derecha.",
      visual: { type: "galton", rows: 3 },
    },
    {
      say: "Sigue una sola bolita: en este recorrido eligió derecha, izquierda y derecha.",
      visual: { type: "galton", rows: 3, path: ["D", "I", "D"] },
      eq: "D · I · D",
    },
    {
      say: "Con tres filas de clavos, cada fila duplica las opciones: dos por dos por dos da ocho caminos posibles en total.",
      visual: { type: "galton", rows: 3, counts: [1, 3, 3, 1] },
      eq: "2 · 2 · 2 = 8 caminos",
    },
    {
      say: "Ojo con creer que todas las casillas tienen igual probabilidad: al extremo izquierdo llega un solo camino, siempre izquierda, así que su probabilidad es un octavo.",
      visual: { type: "galton", rows: 3, path: ["I", "I", "I"], counts: [1, 3, 3, 1], highlight: 0 },
      eq: "1/8",
    },
    {
      say: "En cambio, a las casillas del centro llegan tres caminos distintos cada una. Por eso, cuando cae una lluvia de muchas bolitas, la mayoría se acumula al medio formando una campana.",
      visual: { type: "galton", rows: 3, counts: [1, 3, 3, 1], highlight: 1 },
      eq: "3/8",
    },
    {
      say: "Recuerda la lluvia de bolitas: cada bolita cae al azar y cada fila duplica los caminos, pero juntas forman una campana porque al centro llegan muchos más caminos que a los extremos.",
      visual: {
        type: "list",
        title: "La Lluvia de Bolitas",
        items: ["🔻 Cada fila duplica los caminos (2ⁿ).", "🎯 El centro acumula más bolitas porque tiene más caminos.", "🔔 Juntas forman siempre una campana."],
      },
      eq: "",
    },
  ],
};
