// Metáfora: Piezas de la Misma Forma — solo se juntan piezas iguales: barras x con barras x.
export default {
  id: "semejantes",
  title: "Reducción de términos semejantes",
  grade: "7° Básico",
  beats: [
    {
      say: "Imagina piezas de construcción: barras largas, que llamamos equis, y cuadrados chicos, que llamamos ye. La letra no es un objeto: cada pieza vale un número, y todas las barras equis valen lo mismo.",
      visual: { type: "tokens", size: 60, groups: [{ tile: "x", count: 3, label: "3 barras x" }, { op: "+" }, { tile: "y", count: 2, label: "2 cuadrados y" }] },
    },
    {
      say: "Solo se juntan las piezas de la misma forma: barras con barras. Si tienes tres barras equis y te pasan ocho más, tienes once barras equis.",
      visual: { type: "tokens", size: 60, groups: [{ tile: "x", count: 3, label: "3x" }, { op: "+" }, { tile: "x", count: 8, label: "8x" }] },
    },
    {
      say: "En álgebra pasa lo mismo. Tres equis más ocho equis son once equis. El número de adelante, el coeficiente, dice cuántas hay; la letra dice de qué tipo son.",
      visual: { type: "tokens", size: 60, groups: [{ tile: "x", count: 3, label: "3x" }, { op: "+" }, { tile: "x", count: 8, label: "8x" }, { op: "=" }, { tile: "x", count: 11, label: "11x" }] },
      eq: "3x + 8x = 11x",
    },
    {
      say: "Pero tres barras y dos cuadrados no forman cinco piezas iguales: son de distinta forma, así que no se juntan. Tres equis más dos ye se queda así.",
      visual: { type: "tokens", size: 60, groups: [{ tile: "x", count: 3, label: "3x" }, { op: "+" }, { tile: "y", count: 2, label: "2y" }] },
      eq: "3x + 2y",
    },
    {
      say: "La letra dice la forma de la pieza. Solo se juntan las que tienen exactamente la misma forma: equis con equis, ye con ye, y equis al cuadrado con equis al cuadrado. Ojo con la trampa: nunca sumes los exponentes al reducir, porque tres equis más dos equis son cinco equis y no cinco equis al cuadrado, y jamás juntes equis con equis al cuadrado.",
      visual: { type: "cards", items: [{ icon: "🧩", title: "La letra es la forma de la pieza", text: "Solo se juntan piezas de la misma forma: x con x, y con y, x² con x²" }] },
      eq: "",
    },
    {
      say: "¿Y nueve equis menos doce equis? Tienes nueve, pero debes entregar doce: te faltan tres. El resultado es menos tres equis.",
      visual: { type: "tokens", size: 60, groups: [{ tile: "x", count: 9, label: "9x" }, { op: "−" }, { tile: "x", count: 12, label: "12x" }, { op: "=" }, { tile: "x", count: 3, label: "−3x", debt: true }] },
      eq: "9x − 12x = −3x",
    },
    {
      say: "Con varios términos, vamos de a uno: cinco equis más siete equis son doce equis; menos cuatro equis, ocho equis.",
      visual: { type: "lines", lines: ["5x + 7x − 4x", "= 12x − 4x", "= 8x"] },
      eq: "",
    },
    {
      say: "Y si hay piezas de distinta forma, primero las agrupamos: las equis con las equis, y las ye con las ye. Queda seis equis más dos ye.",
      visual: { type: "lines", lines: ["4x + 3y + 2x − y", "= (4x + 2x) + (3y − y)", "= 6x + 2y"] },
    },
    {
      say: "Paso a paso, con tres equis más dos y más cinco equis menos uno. Paso uno: agrupa los términos con equis. Paso dos: agrupa los números. Paso tres: súmalos por separado.",
      visual: { type: "lines", lines: ["Paso 1: 3x + 5x", "Paso 2: 2 − 1", "Paso 3: 8x + 1"] },
      eq: "",
    },
    {
      say: "Recuerda las piezas de la misma forma: solo se juntan barras equis con barras equis; se suman o restan los números de adelante, y la letra se mantiene igual.",
      visual: {
        type: "list",
        title: "Piezas de la Misma Forma",
        items: ["🧩 Solo se juntan piezas de la misma forma (la misma letra).", "🔢 Se suman o restan los coeficientes.", "🔒 La parte literal no cambia.", "⚠️ Ojo con la trampa: nunca sumes exponentes (3x + 2x = 5x, no 5x²) ni juntes x con x²."],
      },
    },
  ],
};
