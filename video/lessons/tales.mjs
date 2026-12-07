// Metáfora: las paralelas cortan las dos rectas en la misma proporción.
export default {
  id: "tales",
  title: "Teorema de Tales",
  grade: "1° Medio",
  beats: [
    {
      say: "Dos rectas salen del mismo punto. Unas rectas paralelas, las verdes, las cortan.",
      visual: { type: "tales", k: 2, labels: ["", "", "", ""] },
    },
    {
      say: "En la recta de arriba, los trozos miden tres y seis. En la de abajo, el primero mide cinco.",
      visual: { type: "tales", k: 2, labels: ["3", "6", "5", "x"] },
    },
    {
      say: "Tales dice que las paralelas cortan en la misma proporción. Seis es el doble de tres, así que equis es el doble de cinco: diez.",
      visual: { type: "tales", k: 2, labels: ["3", "6", "5", "10"] },
      eq: "3/6 = 5/x → x = {{10}}",
    },
    {
      say: "Ojo: no se suma. De tres a seis hay tres más, pero lo que importa es que se multiplicó por dos.",
      visual: { type: "cards", items: [{ icon: "⚠️", title: "Se multiplica, no se suma", text: "6 es 3 · 2, así que x = 5 · 2 = 10 (no 8)" }] },
      eq: "",
    },
    {
      say: "Así se mide un edificio con su sombra: los rayos del sol son las rectas, y el poste y el edificio, las paralelas. Un poste de un metro y medio da dos metros de sombra. Si la sombra del edificio mide veinticuatro, es doce veces más: el edificio mide dieciocho metros.",
      visual: { type: "table", headers: ["", "Altura", "Sombra"], rows: [["Poste", "1,5 m", "2 m"], ["Edificio", "{{18 m}}", "24 m"], ["Razón", "· 12", "· 12"]] },
      eq: "24 ÷ 2 = 12 → 1,5 · 12 = {{18 m}}",
    },
    {
      say: "Recuerda: con paralelas, los trozos están en la misma proporción. Busca por cuánto se multiplicó y aplícalo al otro lado.",
      visual: {
        type: "list",
        title: "Teorema de Tales",
        items: ["📐 Las paralelas cortan en la misma proporción.", "✖️ Busca por cuánto se multiplicó.", "🏢 Sirve para medir alturas con sombras."],
      },
    },
  ],
};
