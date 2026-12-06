// Metáfora: Las Puertas Ganadoras — divide puertas ganadoras por el total, solo si todas son igual de probables.
const balls = (red, blue) => ({ type: "tokens", size: 70, groups: [{ icon: "🔴", count: red, cols: red, label: `${red} rojas` }, { icon: "🔵", count: blue, cols: blue, label: `${blue} azules` }] });

export default {
  id: "probabilidad-teorica",
  title: "Probabilidad teórica",
  grade: "7° Básico",
  beats: [
    {
      say: "Imagina un concurso con seis puertas idénticas, igual que las seis caras de un dado: todas tienen exactamente la misma oportunidad de abrirse.",
      visual: { type: "lines", lines: ["🎲  1  2  3  4  5  6", "6 puertas igualmente probables"] },
    },
    {
      say: "¿Qué probabilidad hay de sacar un cuatro? Solo una puerta es ganadora, de seis posibles: un sexto.",
      visual: { type: "lines", lines: ["🎲  1  2  3  [[4]]  5  6", "1 puerta ganadora de 6"] },
      eq: "P = 1/6",
    },
    {
      say: "¿Y si ganas con un número par? Sirven tres puertas ganadoras —el dos, el cuatro y el seis— de seis posibles: tres sextos, o sea un medio.",
      visual: { type: "lines", lines: ["🎲  1  [[2]]  3  [[4]]  5  [[6]]", "3 puertas ganadoras de 6"] },
      eq: "P = 3/6 = 1/2",
    },
    {
      say: "Ahora imagina una bolsa con tres bolitas rojas y dos azules. Como todas se sienten iguales, sacas una sin mirar.",
      visual: balls(3, 2),
      eq: "",
    },
    {
      say: "Las puertas ganadoras son las tres bolitas rojas. El total de puertas son todas las bolitas, cinco. La probabilidad de roja es tres quintos.",
      eq: "P(roja) = 3/5",
    },
    {
      say: "Ojo con el error clásico: no se divide rojas por azules. Siempre divide las puertas ganadoras por el total de bolitas.",
      visual: { type: "cards", items: [{ icon: "⚠️", title: "Divide por el total", text: "3 rojas de 5 bolitas: 3/5 (no 3/2)" }] },
      eq: "",
    },
    {
      say: "Recuerda las puertas ganadoras: divide las puertas ganadoras por el total de puertas, solo si todas son igual de probables, y obtendrás un número entre cero y uno.",
      visual: {
        type: "list",
        title: "Las Puertas Ganadoras",
        items: ["🚪 Puertas ganadoras: los casos favorables.", "🎲 Total de puertas: todos los casos igual de probables.", "➗ Favorables ÷ total (entre 0 y 1)."],
      },
    },
  ],
};
