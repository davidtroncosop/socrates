// Metáfora: La Lluvia de Puntos — cada dato cae como una gota sobre su número; donde más se apila está la moda.
export default {
  id: "base-diagrama-puntos",
  title: "Diagrama de puntos y juegos al azar",
  grade: "6° Básico",
  beats: [
    {
      say: "Un diagrama de puntos es un gráfico donde cada resultado aparece como un punto apilado sobre su número, igual que una lluvia de gotas. Sin hacer tablas largas, la columna más alta te grita al instante la moda, el dato que salió más veces.",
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
      eq: "Columna más alta = moda (el que más salió)",
    },
    {
      say: "En estos diez lanzamientos de dado: el tres tiene cuatro puntos, así que es la moda. El total de lanzamientos se obtiene sumando todos los puntos de todas las columnas: uno más dos más cuatro más uno más dos, diez.",
      visual: {
        type: "lines",
        lines: [
          "Total de datos = 1 + 2 + 4 + 1 + 2 = [[10]]",
          "Moda (más frecuente): el {{3}} (4 puntos)",
        ],
      },
      eq: "Total = suma de todos los puntos = {{10}}",
    },
    {
      say: "Cuidado con la trampa al leer la pregunta: si te piden resultados mayores que tres, el tres queda afuera; solo sumas las columnas a su derecha, o sea el cuatro y el cinco: uno más dos da tres resultados.",
      visual: {
        type: "bars",
        ymax: 5,
        ystep: 1,
        bars: [
          { label: "1", values: [1] },
          { label: "2", values: [2] },
          { label: "3 (no)", values: [4] },
          { label: "4 ✓", values: [1] },
          { label: "5 ✓", values: [2] },
        ],
        highlight: 4,
      },
      eq: "⚠️ Mayores que 3 = columnas 4 y 5 → 1 + 2 = {{3}}",
    },
    {
      say: "Recuerda la lluvia de puntos: cada punto representa un dato real, la pila más alta es la moda, y cuando te pidan mayores que un número nunca cuentes esa columna sino solo las de su derecha.",
      visual: {
        type: "list",
        title: "La Lluvia de Puntos",
        items: [
          "🎯 Cada punto sobre un número vale 1 aparición de ese dato.",
          "📈 Columna más alta = moda (más frecuente).",
          "⚠️ «Mayores que 3» suma solo las columnas a la derecha (sin incluir el 3).",
        ],
      },
      eq: "",
    },
  ],
};
