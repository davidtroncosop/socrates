// Metáfora: La Rana y los Rectángulos — múltiplos son saltos de la rana; divisores arman rectángulos exactos; primo solo una fila.
const candies = (count, cols, label) => ({ icon: "🍭", count, cols, label });
const hop = (from) => ({ from, to: from + 3, label: "+3", row: 0 });

export default {
  id: "multiplos-divisores",
  title: "Múltiplos, divisores y primos",
  grade: "6° Básico",
  beats: [
    {
      say: "Imagina una rana que solo da saltos del mismo tamaño: si salta de tres en tres cae en tres, seis, nueve y doce. Esos lugares donde cae la rana son los múltiplos de tres.",
      visual: { type: "cards", items: [{ icon: "🐸", title: "Múltiplos: saltos de la rana", text: "De 3 en 3 cae en 3, 6, 9, 12…" }] },
    },
    {
      say: "En la recta numérica se ve claro: cada salto de la rana mide tres. Ojo: los múltiplos son infinitos, nunca terminan.",
      visual: { type: "numberline", min: 0, max: 15, arrows: [hop(0), hop(3), hop(6), hop(9)] },
      eq: "3, 6, 9, 12…",
    },
    {
      say: "Ahora cambia a los rectángulos: los divisores de un número son todos los rectángulos exactos que puedes armar sin que sobre ni un dulce.",
      visual: { type: "cards", items: [{ icon: "🟦", title: "Divisores: rectángulos exactos", text: "12 dulces arman varios rectángulos sin que sobre ninguno" }] },
      eq: "",
    },
    {
      say: "Con doce dulces armas tres rectángulos exactos: una fila de doce, dos filas de seis o tres filas de cuatro. Por eso los divisores de doce son uno, dos, tres, cuatro, seis y doce.",
      visual: { type: "tokens", size: 40, groups: [candies(12, 12, "1 · 12"), candies(12, 6, "2 · 6"), candies(12, 4, "3 · 4")] },
      eq: "Divisores de 12: 1, 2, 3, 4, 6, 12",
    },
    {
      say: "En cambio, con siete dulces solo cabe una fila de siete: no puedes armar otro rectángulo exacto. Como tiene solo dos divisores, uno y siete, es un número primo. Y ojo: el uno no es primo.",
      visual: { type: "tokens", size: 56, groups: [candies(7, 7, "1 · 7")] },
      eq: "7 es primo",
    },
    {
      say: "Para saber cuándo coinciden dos buses, mira dónde caen juntas dos ranas: una salta de cuatro en cuatro y otra de seis en seis. Su primer encuentro es el mínimo común múltiplo, a los doce minutos.",
      visual: { type: "lines", lines: ["Cada 4: 4, 8, [[12]], 16…", "Cada 6: 6, [[12]], 18…", "Coinciden a los {{12}} minutos"], size: 68 },
      eq: "",
    },
    {
      say: "Recuerda la rana y los rectángulos: los múltiplos son los saltos de la rana, los divisores arman rectángulos exactos sin sobras, y un número primo solo cabe en una fila.",
      visual: {
        type: "list",
        title: "La Rana y los Rectángulos",
        items: ["🐸 Múltiplos: donde cae la rana con saltos iguales.", "🟦 Divisores: los rectángulos exactos que puedes armar.", "1️⃣ Primo: solo cabe en una fila (divisores 1 y él mismo)."],
      },
    },
  ],
};
