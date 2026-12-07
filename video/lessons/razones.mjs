// Metáfora: La Receta que Mantiene el Sabor — repetir tandas completas
// conserva el sabor; sumar lo mismo a cada ingrediente lo cambia.
const tanda = (jugo, agua, label) => [
  { icon: "🍋", count: jugo, cols: Math.min(jugo, 4), label: `${jugo} de jugo` },
  { op: ":" },
  { icon: "💧", count: agua, cols: Math.min(agua, 5), label: label ?? `${agua} de agua` },
];

export default {
  id: "razones",
  title: "Razones",
  grade: "6° Básico",
  beats: [
    {
      say: "Una razón es una receta. Una limonada lleva dos vasos de jugo por cada cinco vasos de agua. Se escribe dos es a cinco.",
      visual: { type: "tokens", size: 58, groups: tanda(2, 5) },
      eq: "2 : 5",
    },
    {
      say: "Para hacer más limonada con el mismo sabor, repites la tanda completa: dos tandas son cuatro vasos de jugo y diez de agua.",
      visual: { type: "tokens", size: 50, groups: tanda(4, 10) },
      eq: "2 : 5 = {{4 : 10}}",
    },
    {
      say: "El error común es sumar. Si a dos de jugo y cinco de agua le sumas dos vasos a cada uno, quedan cuatro de jugo y siete de agua: la limonada sale mucho más ácida. Sumar cambia el sabor; multiplicar lo mantiene.",
      visual: { type: "tokens", size: 54, groups: tanda(4, 7, "7 de agua: ¡otro sabor!") },
      eq: "4 : 7 ≠ 2 : 5",
    },
    {
      say: "Con quince vasos de agua, ¿cuánto jugo? Cuenta las tandas: quince entre cinco, tres tandas. Y tres tandas llevan tres por dos, seis vasos de jugo.",
      visual: {
        type: "machine",
        input: "15 de agua",
        ops: [
          { tag: "tandas", name: "÷ 5", out: "3" },
          { tag: "jugo", name: "· 2", out: "6" },
        ],
        label: "Primero cuántas tandas, después cada ingrediente",
      },
      eq: "2 : 5 = {{6 : 15}}",
    },
    {
      say: "Al revés, una razón grande se simplifica buscando la tanda más chica. Diez es a cuatro: agrupa de a dos y queda cinco es a dos.",
      visual: { type: "lines", lines: ["10 : 4", "= (10 ÷ 2) : (4 ÷ 2)", "= {{5 : 2}}"] },
    },
    {
      say: "Recuerda la receta que mantiene el sabor: una razón dice cuánto de cada cosa hay en una tanda. Para más o menos, repite o divide la tanda completa. Nunca sumes lo mismo a cada lado.",
      visual: {
        type: "list",
        title: "La Receta que Mantiene el Sabor",
        items: ["🍋 Una razón es una tanda: 2 : 5.", "🔁 Multiplica la tanda completa.", "🚫 Sumar lo mismo cambia el sabor.", "✂️ Para simplificar, divide los dos por lo mismo."],
      },
    },
  ],
};
