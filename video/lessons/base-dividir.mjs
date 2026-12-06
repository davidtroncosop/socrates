// Metáfora: Repartir las Cartas — dividir es repartir parejo en vueltas iguales hasta que no alcance para todos.
const candies = (count, label) => ({ icon: "🃏", count, label, cols: Math.min(count, 4) });

export default {
  id: "base-dividir",
  title: "Dividir es repartir",
  grade: "Base",
  beats: [
    {
      say: "Imagina que vas a repartir las cartas en una mesa con tres jugadores: tienes doce cartas y das vueltas parejas, una para cada uno.",
      visual: { type: "tokens", size: 66, groups: [candies(12, "12 cartas")] },
      eq: "12 ÷ 3",
    },
    {
      say: "Das vueltas iguales hasta que no quede ninguna. A cada jugador le tocan cuatro cartas: doce dividido en tres es cuatro.",
      visual: { type: "tokens", size: 66, groups: [candies(4, "jugador 1"), candies(4, "jugador 2"), candies(4, "jugador 3")] },
      eq: "12 ÷ 3 = 4",
    },
    {
      say: "Para calcular sin repartir una por una, piensa en la multiplicación al revés: ¿qué número por tres da doce? Cuatro.",
      visual: { type: "cards", items: [{ icon: "🔁", title: "La multiplicación al revés", text: "12 ÷ 3 = 4 porque 3 · 4 = 12" }] },
    },
    {
      say: "A veces no alcanza para dar otra vuelta completa. Con catorce cartas entre cuatro jugadores, cada uno recibe tres y sobran dos sobre la mesa: ese sobrante es el resto, siempre menor que cuatro.",
      visual: { type: "tokens", size: 58, groups: [candies(3, "3"), candies(3, "3"), candies(3, "3"), candies(3, "3"), { icon: "🃏", count: 2, label: "sobran 2", debt: true, cols: 2 }] },
      eq: "14 ÷ 4 = 3, y sobran [[2]]",
    },
    {
      say: "Con números más grandes, reparte por partes. Ochenta y cuatro dividido en cuatro: ochenta entre cuatro da veinte, cuatro entre cuatro da uno, y en total son veintiuno.",
      visual: { type: "lines", lines: ["84 ÷ 4", "80 ÷ 4 = 20", "4 ÷ 4 = 1", "20 + 1 = [[21]]"] },
      eq: "",
    },
    {
      say: "Probemos con treinta cartas entre cuatro amigos: cuatro por siete es veintiocho, así que cada uno recibe siete y sobran dos de resto.",
      visual: { type: "lines", lines: ["Paso 1: 4 · 7 = 28", "Paso 2: 30 − 28 = 2 de resto", "7 cartas cada uno, sobran {{2}}"] },
      eq: "",
    },
    {
      say: "Recuerda repartir las cartas: dividir es repartir parejo en vueltas iguales hasta que no alcance para todos; usa la multiplicación al revés y recuerda que lo que sobra es el resto.",
      visual: {
        type: "list",
        title: "Repartir las Cartas",
        items: ["🃏 Reparte parejo en vueltas iguales hasta que no alcance.", "🔁 Piensa en la multiplicación al revés.", "🧮 Lo que sobra es el resto y siempre es menor que el divisor."],
      },
    },
  ],
};
