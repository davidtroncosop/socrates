// Metáfora: Monedas de $1, $10 y $100 — cada cifra vale según su moneda: en 482 el 4 vale $400.
const coins = (value, count, label, cols) => ({ tile: String(value), count, label, cols });

export default {
  id: "base-valor-posicional",
  title: "Cada cifra vale según su lugar",
  grade: "Base",
  beats: [
    {
      say: "El valor posicional indica cuánto vale cada dígito según el lugar que ocupa dentro de un número. Imagina abrir tu billetera con monedas de uno, de diez y de cien pesos: en los números pasa igual, cada cifra vale según la moneda de su lugar.",
      visual: { type: "cards", items: [{ icon: "💰", title: "Monedas de $1, $10 y $100", text: "Cada cifra vale según la moneda de su posición" }] },
    },
    {
      say: "Mira el número cuatrocientos ochenta y dos: son cuatro monedas de cien, ocho monedas de diez y dos monedas de uno.",
      visual: { type: "tokens", size: 92, groups: [coins(100, 4, "4 de $100", 2), coins(10, 8, "8 de $10", 4), coins(1, 2, "2 de $1", 2)] },
      eq: "482",
    },
    {
      say: "Ojo con no confundir la cifra con su valor: en cuatrocientos ochenta y dos, el cuatro no vale cuatro, vale cuatrocientos pesos; el ocho vale ochenta y el dos vale dos.",
      eq: "482 = [[400]] + [[80]] + [[2]]",
    },
    {
      say: "El lugar de más a la derecha son las unidades, después vienen las decenas y después las centenas. Cada lugar vale diez veces más que el de su derecha.",
      visual: { type: "table", headers: ["Centenas ($100)", "Decenas ($10)", "Unidades ($1)"], rows: [["4", "8", "2"]], width: 1300 },
    },
    {
      say: "Diez monedas de un peso se cambian por una de diez, y diez monedas de diez por una de cien. Ese cambio se llama canje.",
      visual: { type: "tokens", size: 76, groups: [coins(1, 10, "10 de $1", 5), { op: "=" }, coins(10, 1, "1 de $10", 1)] },
      eq: "",
    },
    {
      say: "Multiplicar por diez es cambiar cada moneda por la que vale diez veces más: todo sube un lugar y a la derecha queda un cero. Cuarenta y seis por diez es cuatrocientos sesenta.",
      visual: { type: "table", headers: ["Centenas", "Decenas", "Unidades"], rows: [["", "4", "6"], ["4", "6", "{{0}}"]], arrow: { from: 0, to: 1, label: "· 10" }, width: 1100 },
      eq: "46 · 10 = 460",
    },
    {
      say: "Recuerda las monedas de uno, diez y cien: cada cifra vale según la moneda de su lugar, así que en cuatrocientos ochenta y dos el cuatro vale cuatrocientos, y al multiplicar por diez todo sube un lugar.",
      visual: {
        type: "list",
        title: "Monedas de $1, $10 y $100",
        items: ["💰 Cada cifra vale según su moneda: en 482 el 4 vale $400.", "🔟 Cada lugar vale 10 veces más que el de su derecha.", "⬆️ Por 10, cada moneda sube un lugar y queda un 0 al final."],
      },
      eq: "",
    },
  ],
};
