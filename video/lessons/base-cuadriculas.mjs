// Metáfora: La Batalla Naval — primero columna (horizontal), después fila (vertical), y cuenta pasos por la cuadrícula.
export default {
  id: "base-cuadriculas",
  title: "Moverse en una cuadrícula",
  grade: "6° Básico",
  beats: [
    {
      say: "Ubicar un lugar en una cuadrícula funciona exactamente igual que la batalla naval: primero miras la columna en horizontal y después la fila en vertical.",
      visual: {
        type: "plane",
        min: 0,
        max: 8,
        walk: [3, 5],
        points: [[3, 5, "Barco (3, 5)", "#145ce6"]],
      },
      eq: "(columna, fila) = {{(3, 5)}}",
    },
    {
      say: "Si te mueves hacia la derecha sumas columnas; hacia la izquierda restas columnas. Si subes sumas filas; si bajas restas filas.",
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
      eq: "De (2, 2) a (6, 5): 4 derecha + 3 arriba = {{7 pasos}}",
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
      say: "Recuerda la batalla naval: primero columna, después fila; suma los pasos horizontales y verticales para la ruta más corta, y multiplica por la escala si te piden metros.",
      visual: {
        type: "list",
        title: "La Batalla Naval",
        items: [
          "🎯 Coordenadas: primero horizontal (columna), después vertical (fila).",
          "➕ Pasos mínimos = diferencia horizontal + diferencia vertical.",
          "📏 Con escala: multiplica el número de cuadrados por los metros de cada uno.",
        ],
      },
      eq: "",
    },
  ],
};
