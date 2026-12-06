// Metáfora: Misma Pizza, Más Cortes — cortar cada trozo igual no cambia cuánto comes: 1/2 = 2/4 = 4/8.
const bar = (parts, filled, partLabel, caption) => ({ type: "bar", total: "1 pizza", parts, filled, partLabel, caption });

export default {
  id: "base-fracciones-equivalentes",
  title: "Fracciones equivalentes",
  grade: "Base",
  beats: [
    {
      say: "Imagina que tienes media pizza sobre la mesa. ¿Qué pasa si le haces más cortes iguales? Sigue siendo la misma pizza, solo con más cortes.",
      visual: bar(2, 1, "1/2", "1/2"),
    },
    {
      say: "Si cortas cada trozo en dos, la misma cantidad de pizza son dos cuartos. Un medio y dos cuartos son equivalentes: comes exactamente lo mismo.",
      visual: bar(4, 2, "1/4", "1/2 = 2/4"),
    },
    {
      say: "Y si cortas cada trozo en tres, son tres sextos. La regla es simple: multiplica arriba y abajo por el mismo número.",
      visual: bar(6, 3, "1/6", "1/2 = 3/6"),
      eq: "(1 · 3)/(2 · 3) = 3/6",
    },
    {
      say: "Para encontrar el número que falta en un medio igual a cuántos sextos: abajo el dos se multiplicó por tres, así que arriba también, uno por tres, tres.",
      visual: { type: "lines", lines: ["1/2 = ?/6", "2 · [[3]] = 6", "1 · [[3]] = {{3}}"] },
      eq: "",
    },
    {
      say: "Simplificar es volver a trozos más grandes: divide arriba y abajo por el mismo número. Seis octavos dividido en dos es tres cuartos.",
      visual: { type: "lines", lines: ["6/8", "6 ÷ 2 = 3 · 8 ÷ 2 = 4", "= {{3/4}}"] },
    },
    {
      say: "Ojo con la trampa clásica: arriba y abajo nunca se suma ni se resta lo mismo, siempre se multiplica o se divide.",
      visual: { type: "cards", items: [{ icon: "⚠️", title: "Multiplica o divide", text: "Nunca sumes ni restes lo mismo arriba y abajo" }] },
    },
    {
      say: "Recuerda misma pizza, más cortes: cortar cada trozo igual no cambia cuánto comes; multiplica o divide arriba y abajo por el mismo número, nunca sumes ni restes.",
      visual: {
        type: "list",
        title: "Misma Pizza, Más Cortes",
        items: ["🍕 Cortar cada trozo igual no cambia cuánto comes: 1/2 = 2/4 = 4/8.", "✖️ Amplificar: multiplica arriba y abajo por lo mismo.", "➗ Simplificar: divide arriba y abajo, nunca sumes ni restes."],
      },
    },
  ],
};
