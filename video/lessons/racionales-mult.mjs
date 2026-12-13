// Metáfora: Parte de una Parte, con Media Vuelta — decide el signo con medias vueltas y multiplica como parte de una parte.
// Metáforas: una parte de una parte (la barra) y la media vuelta del signo
// menos (la recta numérica).
export default {
  id: "racionales-mult",
  title: "Multiplicar y dividir números racionales",
  grade: "8° Básico",
  beats: [
    {
      say: "Los números racionales son fracciones y decimales, positivos o negativos. Se multiplican con dos ideas que ya conoces: tomar una parte de una parte, y la media vuelta del signo menos.",
      visual: { type: "cards", items: [{ icon: "🍫", title: "Parte de una parte", text: "el número" }, { icon: "🔄", title: "Media vuelta", text: "el signo" }] },
    },
    {
      say: "Menos un medio por dos tercios. Imagina una barra de chocolate donde cortas dos tercios y luego tomas la mitad: el truco es ver la multiplicación como una parte de una parte, así que la mitad de dos tercios es un tercio.",
      visual: { type: "bar", total: "1 entero", parts: 6, filled: 2, partLabel: "1/6", caption: "la mitad de 2/3 = 2/6 = 1/3" },
      eq: "1/2 · 2/3 = {{1/3}}",
    },
    {
      say: "Después el signo: un signo menos es una media vuelta, así que el resultado mira hacia los negativos. Menos un medio por dos tercios es menos un tercio.",
      visual: { type: "numberline", min: -1, max: 1, denom: 3, marker: -1 / 3, markerLabel: "−1/3", arrows: [{ from: 0, to: -1 / 3, label: "media vuelta", color: "#dc2626", row: 0 }] },
      eq: "−1/2 · 2/3 = {{−1/3}}",
    },
    {
      say: "Con decimales es igual. Menos cero coma veinticinco por menos ocho: un cuarto de ocho es dos, y dos medias vueltas te dejan mirando al frente. Dos positivo.",
      visual: { type: "lines", lines: ["−0,25 · (−8)", "0,25 · 8 = 2", "dos signos menos → {{+2}}"] },
    },
    {
      say: "Si la temperatura baja uno coma cinco grados cada hora, en tres horas cambia menos uno coma cinco por tres: menos cuatro coma cinco grados.",
      visual: {
        type: "numberline",
        min: -6,
        max: 1,
        step: 0.5,
        every: 1,
        arrows: [
          { from: 0, to: -1.5, label: "−1,5", color: "#dc2626", row: 0 },
          { from: -1.5, to: -3, label: "−1,5", color: "#dc2626", row: 1 },
          { from: -3, to: -4.5, label: "−1,5", color: "#dc2626", row: 0 },
        ],
        marker: -4.5,
      },
      eq: "−1,5 · 3 = {{−4,5}}",
    },
    {
      say: "Para dividir, pregunta cuántas veces cabe. Menos dos tercios dividido en un tercio: en dos tercios caben dos tercios, y como hay un signo menos, el resultado es menos dos. Ojo con la trampa: nunca busques denominador común para multiplicar ni digas que menos por menos da menos.",
      visual: { type: "bar", total: "2/3", parts: 2, filled: 2, partLabel: "1/3", caption: "caben 2 tercios → con el signo, −2" },
      eq: "−2/3 ÷ 1/3 = {{−2}}",
    },
    {
      say: "Recuerda: parte de una parte, con media vuelta. El tamaño sale de tomar una parte de una parte, o de contar cuántas veces cabe; el signo sale de las medias vueltas: iguales da positivo, distintos da negativo.",
      visual: {
        type: "list",
        title: "Parte de una Parte, con Media Vuelta",
        items: ["🍫 · es una parte de una parte.", "🔍 ÷ es cuántas veces cabe.", "🔄 Signos iguales: +. Distintos: −.", "⚠️ Ojo con la trampa: no busques denominador común para multiplicar, y (−)·(−) siempre da +."],
      },
    },
  ],
};
