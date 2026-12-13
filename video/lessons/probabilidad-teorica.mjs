// Metáfora: casos que sirven sobre todos los casos, solo cuando todos tienen
// la misma oportunidad (ruleta pareja vs. ruleta tramposa).
export default {
  id: "probabilidad-teorica",
  title: "Probabilidad teórica",
  grade: "7° Básico",
  beats: [
    {
      say: "La probabilidad teórica consiste en dividir los casos favorables por todos los casos posibles antes de experimentar, cuando todos tienen igual oportunidad. En una ruleta con seis tajadas iguales, es como un dado: seis caras, todas igual de probables.",
      visual: { type: "pie", slices: [1, 2, 3, 4, 5, 6].map((n) => ({ value: 1, label: String(n), text: String(n) })), total: "6 tajadas iguales" },
    },
    {
      say: "Pero en una ruleta con una tajada enorme, no todas tienen la misma oportunidad: la grande sale mucho más. Por eso la fórmula de casos favorables sobre casos posibles solo sirve cuando todos los casos son igual de probables.",
      visual: { type: "pie", slices: [{ value: 5, label: "1", text: "1" }, { value: 1, label: "2", text: "2" }, { value: 1, label: "3", text: "3" }], total: "Tajadas desiguales" },
    },
    {
      say: "¿Qué probabilidad hay de sacar un cinco en un dado? Un caso sirve, de seis posibles: un sexto.",
      visual: { type: "pie", slices: [1, 2, 3, 4, 5, 6].map((n) => ({ value: 1, label: String(n), text: String(n) })), highlight: 4, total: "1 caso de 6" },
      eq: "P(5) = {{1/6}}",
    },
    {
      say: "¿Y sacar un múltiplo de tres? Sirven el tres y el seis: dos de seis, que es un tercio.",
      visual: { type: "lines", lines: ["Múltiplos de 3: 3 y 6", "P = 2/6 = {{1/3}}"] },
    },
    {
      say: "Una bolsa tiene dos bolitas verdes y cinco negras. Sin mirar, sacas una.",
      visual: { type: "tokens", size: 70, groups: [{ icon: "🟢", count: 2, cols: 2, label: "2 verdes" }, { icon: "⚫", count: 5, cols: 5, label: "5 negras" }] },
    },
    {
      say: "Casos favorables: las dos verdes. Casos posibles: todas, siete. La probabilidad de verde es dos séptimos.",
      visual: { type: "bar", total: "7 bolitas", parts: 7, filled: 2, partLabel: "1", caption: "2 verdes de 7" },
      eq: "P(verde) = {{2/7}}",
    },
    {
      say: "Ojo: no se divide verdes por negras. Se divide por el total de bolitas.",
      visual: { type: "cards", items: [{ icon: "⚠️", title: "Divide por el total", text: "2/7, no 2/5" }] },
    },
    {
      say: "Recuerda: si todos los casos tienen la misma oportunidad, la probabilidad es casos favorables dividido en casos posibles. Siempre es un número entre cero y uno.",
      visual: {
        type: "list",
        title: "Las Puertas Ganadoras",
        items: ["🎡 Solo si los casos son igual de probables.", "✅ Favorables ÷ posibles.", "📦 Divide por el total, no por los otros.", "0️⃣–1️⃣ Siempre entre 0 y 1."],
      },
    },
  ],
};
