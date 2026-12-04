// Metáfora: La Lluvia de Puntos — cada dato cae como una gota sobre su número; donde más se apila está la moda.
export default {
  id: "base-diagrama-puntos",
  title: "Diagrama de puntos y juegos al azar",
  grade: "6° Básico",
  beats: [
    {
      say: "Imagina una lluvia de puntos donde cada resultado de un dado cae y se apila justo encima de su número. Sin hacer tablas largas, la columna más alta te grita cuál salió más veces.",
      visual: {
        type: "bars",
        ymax: 5,
        ystep: 1,
        bars: [
          { label: "1", values: [1] },
          { label: "2", values: [2] },
          { label: "3", values: [4] },
          { label: "4", values: [1] },
          { label: "5", values: [2] },
        ],
        highlight: 2,
      },
      eq: "Columna más alta = el que más salió (moda)",
    },
    {
      say: "En este lanzamiento de diez veces: el tres tiene cuatro puntos, así que es el que más salió. El uno y el cuatro tienen solo un punto cada uno.",
      visual: {
        type: "lines",
        lines: [
          "Total de lanzamientos = 1 + 2 + 4 + 1 + 2 = [[10]]",
          "Más frecuente: el {{3}} (4 puntos)",
          "Mayores que 3 (son el 4 y el 5):  1 + 2 = {{3}} resultados",
        ],
      },
      eq: "Mayores que 3: 1 + 2 = {{3}}",
    },
    {
      say: "Fíjate bien cuando te pregunten por resultados mayores que un número: si dice mayores que tres, no cuentes los puntos del tres, suma solo las columnas a su derecha.",
      visual: {
        type: "cards",
        items: [
          { icon: "🔦", title: "Lee cada pregunta con lupa", text: "«Mayores que 3» suma solo las columnas 4, 5 y 6 (sin incluir el 3)" },
        ],
      },
      eq: "",
    },
    {
      say: "Recuerda la lluvia de puntos: cada punto representa un dato real; la pila más alta es lo más frecuente, y para contar grupos solo suma los puntos de las columnas que piden.",
      visual: {
        type: "list",
        title: "La Lluvia de Puntos",
        items: [
          "🎯 Cada punto sobre un número vale 1 aparición de ese dato.",
          "📈 Columna más alta = dato más frecuente; más baja = menos frecuente.",
          "➕ Para «mayores que k», suma solo las columnas a la derecha de k.",
        ],
      },
      eq: "",
    },
  ],
};
