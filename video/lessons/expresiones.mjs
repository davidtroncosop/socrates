// Metáfora: la letra es una caja que guarda un número; una expresión es una
// máquina que hace siempre lo mismo con el número que entra.
const bal = (x, left, right, more = {}) => ({ type: "balance", x, left, right, ...more });

export default {
  id: "expresiones",
  title: "Expresiones con letras",
  grade: "6° Básico",
  beats: [
    {
      say: "Una letra es como una caja que guarda un número. Ese número puede cambiar.",
      visual: { type: "cards", items: [{ icon: "📦", title: "La letra guarda un número", text: "n puede valer 6, 10 o cualquier otro" }] },
    },
    {
      say: "Una expresión es una máquina. Cuatro ene más tres dice: el número que entra se multiplica por cuatro y después se le suma tres. Si entra el seis: cuatro por seis, veinticuatro; más tres, veintisiete.",
      visual: {
        type: "machine",
        input: "n = 6",
        ops: [
          { tag: "1º", name: "· 4", out: "24" },
          { tag: "2º", name: "+ 3", out: "27" },
        ],
        label: "La máquina 4n + 3",
      },
      eq: "4 · 6 + 3 = {{27}}",
    },
    {
      say: "La misma máquina sirve para cualquier número: si entra el diez, sale cuatro por diez más tres, cuarenta y tres.",
      visual: {
        type: "machine",
        input: "n = 10",
        ops: [
          { tag: "1º", name: "· 4", out: "40" },
          { tag: "2º", name: "+ 3", out: "43" },
        ],
        label: "La máquina 4n + 3",
      },
      eq: "4 · 10 + 3 = {{43}}",
    },
    {
      say: "Ojo: cuatro ene no es cuarenta y seis. No se pegan los números: se multiplican.",
      visual: { type: "cards", items: [{ icon: "⚠️", title: "4n no es 46", text: "4n es 4 · n: con n = 6, 4 · 6 = 24" }] },
    },
    {
      say: "También puedes descubrir el número escondido. Un número más seis es diecinueve. En la balanza: una caja y seis bolitas pesan lo mismo que diecinueve bolitas.",
      visual: bal(13, { bags: 1, balls: 6 }, { balls: 19 }),
      eq: "n + 6 = 19",
    },
    {
      say: "Quita seis bolitas de cada lado. La caja pesa lo mismo que trece bolitas: el número es trece.",
      visual: bal(13, { bags: 1 }, { balls: 13 }),
      eq: "n = {{13}}",
    },
    {
      say: "Recuerda: la letra guarda un número y la expresión es una máquina que siempre hace lo mismo con él. Para encontrar el número escondido, haz lo mismo en los dos lados de la balanza.",
      visual: {
        type: "list",
        title: "Expresiones con letras",
        items: ["📦 La letra guarda un número.", "⚙️ 4n + 3: multiplica por 4 y suma 3.", "✖️ 4n es 4 · n.", "⚖️ Lo mismo en los dos lados."],
      },
      eq: "",
    },
  ],
};
