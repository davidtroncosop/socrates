// Metáfora: El Reparto de Billetes — reparte primero las centenas ($100), canjea
// lo que sobra por decenas ($10) y unidades ($1), y escribe 0 si no alcanza.
export default {
  id: "base-division-larga",
  title: "División larga paso a paso",
  grade: "6° Básico",
  beats: [
    {
      say: "La división larga consiste en repartir un número grande paso a paso, desde el valor posicional más alto al más bajo. Imagina el truco de repartir billetes en sobres: para dividir setecientos treinta y ocho entre tres, reparte primero las placas de cien, luego las barras de diez y al final los cubitos de uno.",
      visual: {
        type: "blocks3d",
        mode: "base10",
        powers: [2, 1, 0],
        focus: 0,
      },
      eq: "738 ÷ 3  (7 de 100 · 3 de 10 · 8 de 1)",
    },
    {
      say: "Empezamos con los siete billetes de cien entre tres amigos: tocan dos para cada uno y sobra un billete de cien. Ese billete que sobra no se pierde: se canjea por diez monedas de diez.",
      visual: {
        type: "tokens",
        size: 56,
        groups: [
          { tile: "100", count: 2, label: "amigo 1", cols: 2 },
          { tile: "100", count: 2, label: "amigo 2", cols: 2 },
          { tile: "100", count: 2, label: "amigo 3", cols: 2 },
          { tile: "100", count: 1, label: "sobra 1 → canje", debt: true, cols: 1 },
        ],
      },
      eq: "7 ÷ 3 = {{2}} centenas (sobra 1)",
    },
    {
      say: "Con las diez monedas del canje más las tres que ya había, tenemos trece decenas. Trece entre tres da cuatro para cada amigo, y sobra una decena que se canjea por diez unidades.",
      visual: {
        type: "tokens",
        size: 50,
        groups: [
          { tile: "10", count: 4, label: "amigo 1", cols: 2 },
          { tile: "10", count: 4, label: "amigo 2", cols: 2 },
          { tile: "10", count: 4, label: "amigo 3", cols: 2 },
          { tile: "10", count: 1, label: "sobra 1 → canje", debt: true, cols: 1 },
        ],
      },
      eq: "13 ÷ 3 = {{4}} decenas (sobra 1)",
    },
    {
      say: "Ahora juntamos las diez unidades canjeadas con las ocho iniciales: dieciocho entre tres son seis para cada uno, sin resto. Cada amigo recibe doscientos más cuarenta más seis: doscientos cuarenta y seis.",
      visual: {
        type: "bars3d",
        stacked: true,
        series: ["Centenas (200)", "Decenas (40)", "Unidades (6)"],
        bars: [
          { label: "Amigo 1", values: [200, 40, 6], display: "246" },
          { label: "Amigo 2", values: [200, 40, 6], display: "246" },
          { label: "Amigo 3", values: [200, 40, 6], display: "246" },
        ],
        badgeTitle: "Comprobación",
        badge: "246 · 3 = 738 ✓",
      },
      eq: "738 ÷ 3 = {{246}}",
    },
    {
      say: "Cuidado con el cero intermedio: al dividir seiscientos dieciocho entre seis, seis centenas dan una por persona; luego una decena entre seis no alcanza, así que escribes cero en las decenas antes de canjear por dieciocho unidades y obtener tres.",
      visual: {
        type: "lines",
        lines: ["618 ÷ 6:", "6 centenas ÷ 6 = 1", "1 decena ÷ 6 = [[0]] (no alcanza)", "18 unidades ÷ 6 = 3  →  {{103}}"],
      },
      eq: "618 ÷ 6 = {{103}}",
    },
    {
      say: "Recuerda el reparto de billetes: parte por las centenas, canjea lo que sobra por diez del lugar siguiente, escribe cero cuando no alcanza y comprueba multiplicando.",
      visual: {
        type: "list",
        title: "El Reparto de Billetes",
        items: [
          "📦 Reparte de izquierda a derecha: centenas, decenas, unidades.",
          "🔁 Lo que sobra se canjea por 10 del lugar siguiente.",
          "0️⃣ Si un lugar no alcanza para repartir, escribe 0.",
          "✖️ Comprueba siempre: cociente · divisor + resto = dividendo.",
        ],
      },
      eq: "",
    },
  ],
};
