// Metáfora: Triángulos de Fósforos — cada figura nueva agrega lo mismo: ese salto multiplica a n.
// fósforos: cada triángulo nuevo necesita 2 fósforos más (regla 2n + 1).
const sticks = (n) => ({ icon: "🥢", count: 2 * n + 1, cols: Math.min(2 * n + 1, 7), label: `${n} ${n === 1 ? "triángulo" : "triángulos"}: ${2 * n + 1} fósforos` });

export default {
  id: "patrones",
  title: "Patrones y tablas",
  grade: "6° Básico",
  beats: [
    {
      say: "Un patrón sigue una regla. Mira: cuatro, nueve, catorce, diecinueve. Para descubrir qué sigue, mide cada salto en la recta.",
      visual: {
        type: "numberline",
        min: 0,
        max: 25,
        every: 5,
        arrows: [
          { from: 4, to: 9, label: "+5", color: "#145ce6", row: 0 },
          { from: 9, to: 14, label: "+5", color: "#145ce6", row: 1 },
          { from: 14, to: 19, label: "+5", color: "#145ce6", row: 0 },
        ],
      },
      eq: "4, 9, 14, 19, ?",
    },
    {
      say: "Todos los saltos son de cinco. Un salto más desde el diecinueve: veinticuatro.",
      visual: {
        type: "numberline",
        min: 0,
        max: 25,
        every: 5,
        arrows: [{ from: 19, to: 24, label: "+5", color: "#047857", row: 0 }],
        marker: 24,
      },
      eq: "19 + 5 = {{24}}",
    },
    {
      say: "Ahora imagina armar un tren de triángulos de fósforos, como vagones enganchados. El primer triángulo usa tres fósforos.",
      visual: { type: "tokens", size: 58, groups: [sticks(1)] },
    },
    {
      say: "Para dos triángulos pegados, comparten un lado: bastan cinco fósforos. Con tres triángulos, siete. Cada triángulo nuevo agrega solo dos fósforos.",
      visual: { type: "tokens", size: 50, groups: [sticks(2), sticks(3)] },
    },
    {
      say: "Una tabla deja ver la regla: uno da tres, dos da cinco, tres da siete. Ojo con la trampa: nunca multipliques simplemente tres por ene, porque los triángulos pegados comparten lados; el truco es multiplicar el salto, dos, por ene y ajustar sumando uno.",
      visual: { type: "table", headers: ["Triángulos", "Fósforos"], rows: [["1", "3"], ["2", "5"], ["3", "7"], ["n", "{{2n + 1}}"]] },
      eq: "Fósforos = 2 · triángulos + 1",
    },
    {
      say: "Con la regla sabes lo que viene sin dibujar todo. Diez triángulos: dos por diez, más uno, veintiún fósforos.",
      visual: {
        type: "machine",
        input: "10",
        ops: [
          { tag: "1º", name: "· 2", out: "20" },
          { tag: "2º", name: "+ 1", out: "21" },
        ],
        label: "La regla 2n + 1",
      },
      eq: "2 · 10 + 1 = {{21}}",
    },
    {
      say: "Recuerda los triángulos de fósforos: cada figura nueva agrega lo mismo, y ese salto es el que multiplica al número de la figura. Escribe la regla y úsala para encontrar lo que falta.",
      visual: {
        type: "list",
        title: "Triángulos de Fósforos",
        items: ["🔎 Mide el salto entre un paso y el siguiente.", "📋 Ordena los datos en una tabla.", "🧮 Escribe la regla y úsala sin dibujar todo.", "⚠️ Ojo: si comparten lados, nunca multipliques el primero por n; usa el salto."],
      },
    },
  ],
};
