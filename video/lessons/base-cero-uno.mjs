// Metáfora: El Espejo del 1 y el Hoyo del 0 — por 1 queda igual, por 0 cae al hoyo, y por 0 nunca se divide.
export default {
  id: "base-cero-uno",
  title: "El 0 y el 1 en las operaciones",
  grade: "6° Básico",
  beats: [
    {
      say: "En la multiplicación, el número uno funciona como un espejo perfecto: cualquier número que se multiplica por uno o se divide por uno sale exactamente igual.",
      visual: {
        type: "machine",
        input: "84",
        ops: [{ tag: "El espejo", name: "× 1", out: "84" }],
        label: "84 · 1 = 84   ·   84 ÷ 1 = 84",
      },
      eq: "n · 1 = {{n}}   ·   n ÷ 1 = {{n}}",
    },
    {
      say: "En cambio, el cero en la multiplicación es un hoyo negro: cualquier número multiplicado por cero, por gigante que sea, desaparece y sale cero.",
      visual: {
        type: "machine",
        input: "325",
        ops: [{ tag: "El hoyo", name: "× 0", out: "0" }],
        label: "Todo multiplicado por 0 cae a 0",
      },
      eq: "n · 0 = {{0}}",
    },
    {
      say: "¿Qué pasa al dividir? Si repartes cero dulces entre cincuenta amigos, a cada uno le toca cero. Y si divides un número distinto de cero por sí mismo, siempre cabe una vez exacta.",
      visual: {
        type: "lines",
        lines: [
          "0 ÷ 50 = {{0}}   (repartir nada da nada)",
          "64 ÷ 64 = {{1}}   (todo número cabe 1 vez en sí mismo)",
        ],
      },
      eq: "0 ÷ n = {{0}}   ·   n ÷ n = {{1}}",
    },
    {
      say: "Pero atención con la única regla prohibida: nunca se puede dividir por cero, porque ningún número multiplicado por cero logra devolver un número distinto de cero.",
      visual: {
        type: "cards",
        items: [
          { icon: "🚫", title: "Nunca dividas por 0", text: "5 ÷ 0 no existe (ningún número × 0 da 5)" },
        ],
      },
      eq: "",
    },
    {
      say: "Recuerda el espejo del uno y el hoyo del cero: por uno todo queda igual, por cero todo se vuelve cero, un número dividido por sí mismo da uno, y por cero jamás se divide.",
      visual: {
        type: "list",
        title: "El Espejo del 1 y el Hoyo del 0",
        items: [
          "1️⃣ Espejo: n · 1 = n,  n ÷ 1 = n  y  n ÷ n = 1.",
          "0️⃣ Hoyo del 0: n · 0 = 0  y  0 ÷ n = 0.",
          "🚫 Dividir por 0 es imposible.",
        ],
      },
      eq: "",
    },
  ],
};
