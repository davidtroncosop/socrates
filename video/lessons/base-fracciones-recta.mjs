// Metáfora: La Huincha entre 0 y 1 — divide del 0 al 1 en las partes de abajo y avanza las de arriba.
export default {
  id: "base-fracciones-recta",
  title: "Fracciones en la recta numérica",
  grade: "6° Básico",
  beats: [
    {
      say: "Para ubicar una fracción en la recta numérica, imagina una huincha entre cero y uno. El número de abajo te dice en cuántos saltos iguales cortas la huincha, y el de arriba cuántos saltos avanzas.",
      visual: {
        type: "numberline",
        min: 0,
        max: 4,
        marker: 3,
        arrows: [{ from: 0, to: 3, label: "3 saltos de 1/4 = 3/4", color: "#145ce6", row: 0 }],
      },
      eq: "3/4 = 3 saltos de un tramo dividido en 4",
    },
    {
      say: "Si el numerador es más grande que el denominador, te pasas del uno. Por ejemplo, un entero y dos tercios equivale a tres tercios más dos tercios: cinco tercios.",
      visual: {
        type: "lines",
        lines: [
          "1 entero en tercios = 3/3",
          "1 y 2/3 = 3/3 + 2/3 = {{5/3}}",
        ],
      },
      eq: "1 y 2/3 = {{5/3}}",
    },
    {
      say: "En la recta, siempre es mayor la fracción que queda más a la derecha. Y si buscas el punto medio exacto entre cero y un tercio, divide un tercio en dos: un sexto.",
      visual: {
        type: "lines",
        lines: [
          "Entre 3/6 y 5/6:  5/6 está más a la derecha → es mayor",
          "Mitad entre 0 y 1/3:  (1/3) ÷ 2 = {{1/6}}",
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
        ],
      },
      eq: "",
    },
  ],
};
