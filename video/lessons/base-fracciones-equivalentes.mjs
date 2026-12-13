// Metáfora: Misma Barra, Más Cortes — cortar cada trozo en partes iguales multiplica arriba y abajo por igual.
const bar = (parts, filled, partLabel, caption) => ({ type: "bar", total: "1 barra de chocolate", parts, filled, partLabel, caption });

export default {
  id: "base-fracciones-equivalentes",
  title: "Fracciones equivalentes",
  grade: "Base",
  beats: [
    {
      say: "Las fracciones equivalentes son fracciones escritas con números distintos que representan exactamente la misma cantidad. Toma una barra de chocolate cortada en dos partes iguales y quédate con una: media barra.",
      visual: bar(2, 1, "1/2", "1/2"),
    },
    {
      say: "Si cortas cada trozo en dos, la misma cantidad de chocolate son dos cuartos. Un medio y dos cuartos son equivalentes: valen lo mismo, solo cambian los cortes.",
      visual: bar(4, 2, "1/4", "1/2 = 2/4"),
      eq: "1/2 = {{2/4}}",
    },
    {
      say: "Y si vuelves a cortar cada trozo en dos, son cuatro octavos. Cada corte multiplica por el mismo número los trozos que tienes y los trozos del total.",
      visual: bar(8, 4, "1/8", "1/2 = 2/4 = 4/8"),
      eq: "(1 · 4)/(2 · 4) = {{4/8}}",
    },
    {
      say: "La regla para amplificar: multiplica arriba y abajo por el mismo número. Tres cuartos, por cinco arriba y abajo: quince veinteavos.",
      visual: { type: "lines", lines: ["3/4", "= (3 · 5)/(4 · 5)", "= {{15/20}}"] },
    },
    {
      say: "Simplificar es juntar trozos. Quince veinteavos: si juntas los trozos de a cinco, quedan cuatro bloques grandes y tienes tres. Quince veinteavos es tres cuartos.",
      visual: bar(4, 3, "5/20", "15/20 = 3/4 (bloques de a 5)"),
      eq: "(15 ÷ 5)/(20 ÷ 5) = {{3/4}}",
    },
    {
      say: "Ojo: arriba y abajo no se suma ni se resta lo mismo. Se multiplica o se divide.",
      visual: { type: "cards", items: [{ icon: "⚠️", title: "No se suma", text: "1/2 no es (1 + 2)/(2 + 2)" }] },
    },
    {
      say: "Recuerda: misma barra, más cortes. Cortar cada trozo en partes iguales multiplica arriba y abajo por el mismo número; juntar trozos los divide.",
      visual: {
        type: "list",
        title: "Misma Barra, Más Cortes",
        items: ["🍫 Misma barra, distintos cortes.", "✖️ Amplificar: · arriba y abajo.", "➗ Simplificar: ÷ arriba y abajo.", "🚫 Nunca sumes lo mismo."],
      },
    },
  ],
};
