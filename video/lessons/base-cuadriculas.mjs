// Metáfora: La Batalla Naval — primero caminas (columna horizontal), después subes (fila vertical).
export default {
  id: "base-cuadriculas",
  title: "Moverse en una cuadrícula",
  grade: "6° Básico",
  beats: [
    {
      say: "Una coordenada es la dirección exacta de un punto en una cuadrícula, y funciona igual que la batalla naval. Usa el truco del edificio: primero caminas en horizontal para entrar por la columna, y después subes en vertical en el ascensor por la fila.",
      visual: {
        type: "plane",
        min: 0,
        max: 8,
        walk: [3, 5],
        points: [[3, 5, "Barco (3, 5)", "#145ce6"]],
      },
      eq: "(primero caminas, después subes) = {{(3, 5)}}",
    },
    {
      say: "Cuidado con la trampa más común: el orden importa siempre. El punto tres coma cinco no es lo mismo que cinco coma tres; si das vuelta los números, tu disparo cae en otro lugar del mapa. Además, a la derecha sumas columnas, a la izquierda restas, arriba sumas filas y abajo restas.",
      visual: {
        type: "plane",
        min: 0,
        max: 8,
        points: [
          [2, 2, "Inicio (2, 2)", "#145ce6"],
          [6, 5, "Meta (6, 5)", "#047857"],
        ],
        vector: [[2, 2], [4, 3]],
      },
      eq: "⚠️ (3, 5) ≠ (5, 3)  ·  (2, 2) → (6, 5): 4 der. + 3 arr.",
    },
    {
      say: "Para contar los pasos mínimos entre dos casillas moviéndote solo por las líneas, suma la distancia horizontal más la vertical: de dos coma dos a seis coma cinco son cuatro pasos al lado y tres arriba, siete pasos en total.",
      visual: {
        type: "lines",
        lines: [
          "Horizontal:  6 − 2 = [[4]] pasos",
          "Vertical:  5 − 2 = [[3]] pasos",
          "Total pasos mínimos = 4 + 3 = {{7}}",
        ],
      },
      eq: "4 + 3 = {{7 pasos}}",
    },
    {
      say: "Y si el mapa trae una escala donde cada cuadrado vale veinte metros, simplemente multiplica la cantidad de cuadrados por veinte: seis cuadrados son seis por veinte, ciento veinte metros.",
      visual: {
        type: "lines",
        lines: [
          "Escala: 1 cuadrado = 20 m",
          "6 cuadrados = 6 · 20 = {{120 m}}",
        ],
      },
      eq: "6 · 20 m = {{120 m}}",
    },
    {
      say: "Recuerda la batalla naval y el truco del edificio: primero caminas en columna y después subes en fila sin invertir el orden, suma pasos horizontales y verticales para la ruta más corta, y multiplica por la escala si te piden metros.",
      visual: {
        type: "list",
        title: "La Batalla Naval",
        items: [
          "🏢 Primero caminas (columna), después subes (fila).",
          "⚠️ El orden importa: (3, 5) ≠ (5, 3).",
          "➕ Pasos mínimos = diferencia horizontal + diferencia vertical.",
          "📏 Con escala: multiplica cuadrados por los metros de cada uno.",
        ],
      },
      eq: "",
    },
  ],
};
