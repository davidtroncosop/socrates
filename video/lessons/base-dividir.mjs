// Metáfora: Repartir Monedas — dividir es repartir parejo; lo que no alcanza para todos es el resto.
const candies = (count, label) => ({ icon: "🪙", count, label, cols: Math.min(count, 4) });

export default {
  id: "base-dividir",
  title: "Dividir es repartir",
  grade: "Base",
  beats: [
    {
      say: "Dividir consiste en repartir una cantidad en partes iguales o averiguar cuántos grupos del mismo tamaño caben en ella. Imagina que repartes doce monedas entre tres amigos y das vueltas parejas, una para cada uno.",
      visual: { type: "tokens", size: 66, groups: [candies(12, "12 monedas")] },
      eq: "12 ÷ 3",
    },
    {
      say: "Das vueltas iguales hasta que no quede ninguna. A cada amigo le tocan cuatro monedas: doce dividido en tres es cuatro.",
      visual: { type: "tokens", size: 66, groups: [candies(4, "amigo 1"), candies(4, "amigo 2"), candies(4, "amigo 3")] },
      eq: "12 ÷ 3 = 4",
    },
    {
      say: "Para calcular sin repartir una por una, piensa en la multiplicación al revés: ¿qué número por tres da doce? Cuatro.",
      visual: { type: "cards", items: [{ icon: "🔁", title: "La multiplicación al revés", text: "12 ÷ 3 = 4 porque 3 · 4 = 12" }] },
    },
    {
      say: "A veces no alcanza para dar otra vuelta completa. Con catorce monedas entre cuatro amigos, cada uno recibe tres y sobran dos sobre la mesa: ese sobrante es el resto, siempre menor que cuatro.",
      visual: { type: "tokens", size: 58, groups: [candies(3, "3"), candies(3, "3"), candies(3, "3"), candies(3, "3"), { icon: "🪙", count: 2, label: "sobran 2", debt: true, cols: 2 }] },
      eq: "14 ÷ 4 = 3, y sobran [[2]]",
    },
    {
      say: "Con números más grandes, reparte por partes. Ochenta y cuatro dividido en cuatro: ochenta entre cuatro da veinte, cuatro entre cuatro da uno, y en total son veintiuno.",
      visual: { type: "lines", lines: ["84 ÷ 4", "80 ÷ 4 = 20", "4 ÷ 4 = 1", "20 + 1 = [[21]]"] },
      eq: "",
    },
    {
      say: "Probemos con treinta monedas entre cuatro amigos: cuatro por siete es veintiocho, así que cada uno recibe siete y sobran dos de resto.",
      visual: { type: "lines", lines: ["Paso 1: 4 · 7 = 28", "Paso 2: 30 − 28 = 2 de resto", "$7 cada uno, sobran {{2}}"] },
      eq: "",
    },
    {
      say: "Recuerda repartir monedas: dividir es repartir parejo hasta que no alcance para todos; usa la multiplicación al revés, y lo que no alcanza para todos es el resto.",
      visual: {
        type: "list",
        title: "Repartir Monedas",
        items: ["🃏 Reparte parejo en vueltas iguales hasta que no alcance.", "🔁 Piensa en la multiplicación al revés.", "🧮 Lo que sobra es el resto y siempre es menor que el divisor."],
      },
    },
  ],
};
