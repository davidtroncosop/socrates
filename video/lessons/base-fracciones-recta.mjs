// Metáfora: La Huincha entre 0 y 1 — divide del 0 al 1 en las partes de abajo y avanza las de arriba.
export default {
  id: "base-fracciones-recta",
  title: "Fracciones en la recta numérica",
  grade: "6° Básico",
  beats: [
    {
      say: "La recta numérica es una línea ordenada donde cada número y cada fracción ocupa un lugar exacto según su valor. Para ubicar una fracción, imagina una huincha entre cero y uno: el número de abajo indica en cuántos saltos iguales cortas la huincha, y el de arriba cuántos saltos avanzas.",
      visual: {
        type: "numberline",
        min: 0,
        max: 1,
        denom: 4,
        marker: 0.75,
        markerLabel: "3/4",
        arrows: [{ from: 0, to: 0.75, label: "3 saltos de 1/4 = 3/4", color: "#145ce6", row: 0 }],
      },
      eq: "3/4 = 3 saltos de un tramo dividido en 4",
    },
    {
      say: "Si el numerador es más grande que el denominador, te pasas del uno. Por ejemplo, un entero y dos tercios equivale a tres tercios más dos tercios: cinco tercios.",
      visual: {
        type: "numberline",
        min: 0,
        max: 2,
        denom: 3,
        marker: 5 / 3,
        markerLabel: "5/3",
        arrows: [
          { from: 0, to: 1, label: "1 entero = 3/3", color: "#047857", row: 0 },
          { from: 1, to: 5 / 3, label: "+ 2/3 = 5/3", color: "#145ce6", row: 0 },
        ],
      },
      eq: "1 y 2/3 = {{5/3}}",
    },
    {
      say: "En la recta, siempre es mayor la fracción que queda más a la derecha. Y si buscas el punto medio exacto entre cero y un tercio, divide un tercio en dos: un sexto. Ojo con la trampa: cuenta siempre los espacios o saltos entre cero y uno, nunca las rayitas incluyendo el cero, y recuerda que un denominador más grande produce trozos más chicos.",
      visual: {
        type: "numberline",
        min: 0,
        max: 1,
        denom: 6,
        marker: 1 / 6,
        markerLabel: "1/6",
        arrows: [
          { from: 0, to: 1 / 3, label: "de 0 a 1/3", color: "#d97706", row: 0 },
          { from: 0, to: 1 / 6, label: "mitad = 1/6", color: "#047857", row: 1 },
        ],
      },
      eq: "Más a la derecha = más grande",
    },
    {
      say: "Recuerda la huincha entre cero y uno: parte el tramo según el denominador, avanza según el numerador, y el que llega más a la derecha siempre es mayor.",
      visual: {
        type: "list",
        title: "La Huincha entre 0 y 1",
        items: [
          "📏 Denominador = en cuántas partes iguales se corta del 0 al 1.",
          "🪜 Numerador = cuántos saltos avanzas desde el 0.",
          "🎯 Más a la derecha en la recta = número mayor.",
          "⚠️ Trampa: cuenta los saltos (espacios), nunca las rayitas contando el 0.",
        ],
      },
      eq: "",
    },
  ],
};
