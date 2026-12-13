// Metáfora: El Sobre de la Incógnita — cada letra guarda un número: 2n + 1 son dos sobres iguales y una ficha.
const bal = (x, left, right, more = {}) => ({ type: "balance", x, left, right, ...more });

export default {
  id: "expresiones",
  title: "Expresiones con letras",
  grade: "6° Básico",
  beats: [
    {
      say: "Una expresión algebraica es una combinación de números, letras y operaciones que representa un valor que puede cambiar. Cada letra funciona como el sobre de la incógnita: un sobre cerrado que guarda un número adentro.",
      visual: { type: "cards", items: [{ icon: "✉️", title: "El sobre guarda un número", text: "n puede valer 4, 10 o cualquier otro" }] },
    },
    {
      say: "Tres ene más dos dice: multiplica el número por tres y súmale dos. Tres ene es tres por ene.",
      visual: { type: "lines", lines: ["3n + 2", "= 3 · n + 2"] },
    },
    {
      say: "Si ene vale cuatro, cambia la letra por el cuatro: tres por cuatro es doce, más dos, catorce.",
      visual: { type: "lines", lines: ["n = 4", "3 · [[4]] + 2", "= 12 + 2 = {{14}}"] },
    },
    {
      say: "Ojo: tres ene no es treinta y cuatro. No se pegan los números: se multiplican.",
      visual: { type: "cards", items: [{ icon: "⚠️", title: "3n no es 34", text: "3n es 3 · n: con n = 4, 3 · 4 = 12" }] },
    },
    {
      say: "También puedes descubrir el número escondido dentro del sobre. Un número más siete es quince. En la balanza: un sobre y siete bolitas pesan lo mismo que quince bolitas.",
      visual: bal(8, { bags: 1, balls: 7 }, { balls: 15 }),
      eq: "n + 7 = 15",
    },
    {
      say: "Quita siete bolitas de cada lado. El sobre pesa lo mismo que ocho bolitas: el número es ocho.",
      visual: bal(8, { bags: 1 }, { balls: 8 }),
      eq: "n = 8",
    },
    {
      say: "Recuerda el sobre de la incógnita: cada letra guarda un número, tres ene es tres por ene, y para descubrir qué hay en el sobre haz lo mismo en los dos lados de la balanza.",
      visual: {
        type: "list",
        title: "El Sobre de la Incógnita",
        items: ["✉️ Cada letra es un sobre que guarda un número.", "✖️ 3n es 3 · n (tres sobres iguales).", "⚖️ Lo mismo en los dos lados."],
      },
      eq: "",
    },
  ],
};
