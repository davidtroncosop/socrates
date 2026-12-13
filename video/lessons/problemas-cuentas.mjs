// Metáfora: La Boleta en Barras — la propina es un trozo más de la barra; después se parte parejo.
// propina del 10 % añade 1 bloque igual y el total se reparte en barras 3D.
export default {
  id: "problemas-cuentas",
  title: "Problemas: cuentas de la casa",
  grade: "7° Básico",
  beats: [
    {
      say: "Resolver problemas de cuentas de la casa consiste en sumar porcentajes como propinas o alzas a una boleta y repartir el total en partes iguales. Tres amigos cenan juntos y llega una cuenta de treinta mil pesos. Imagina la boleta como una barra partida en diez porciones iguales: cada diez por ciento vale tres mil pesos.",
      visual: {
        type: "bar",
        total: "Cuenta $30.000 (100 %)",
        parts: 10,
        filled: 10,
        partLabel: "$3.000",
        caption: "Cada bloque de 10 % vale $3.000",
      },
      eq: "10 % de 30.000 = 30.000 ÷ 10 = {{$3.000}}",
    },
    {
      say: "Agregar el diez por ciento de propina es pegar una porción más encima de la cuenta: treinta mil más tres mil suman treinta y tres mil pesos en total.",
      visual: {
        type: "bars3d",
        stacked: true,
        series: ["Cuenta ($30.000)", "Propina 10 % ($3.000)"],
        bars: [
          { label: "Solo cuenta", values: [30000], display: "$30.000" },
          { label: "Con propina", values: [30000, 3000], display: "$33.000" },
        ],
        highlight: 1,
        badgeTitle: "Total con propina",
        badge: "30.000 + 3.000 = $33.000",
      },
      eq: "30.000 + 3.000 = {{$33.000}}",
    },
    {
      say: "Ahora repartimos los treinta y tres mil en partes iguales entre los tres amigos: treinta y tres mil dividido en tres entrega once mil pesos por persona.",
      visual: {
        type: "bars3d",
        bars: [
          { label: "Amigo 1", value: 11000, display: "$11.000", color: "blue" },
          { label: "Amigo 2", value: 11000, display: "$11.000", color: "amber" },
          { label: "Amigo 3", value: 11000, display: "$11.000", color: "green" },
        ],
        badgeTitle: "Reparto justo",
        badge: "33.000 ÷ 3 = $11.000",
      },
      eq: "33.000 ÷ 3 = {{$11.000}}",
    },
    {
      say: "En las boletas de la casa funciona igual cuando sube una tarifa. Si el gas costaba quince mil y sube diez por ciento, se suma un bloque de mil quinientos y la nueva cuenta queda en dieciséis mil quinientos.",
      visual: {
        type: "bars3d",
        stacked: true,
        series: ["Tarifa anterior", "Aumento (+10 %)"],
        bars: [
          { label: "Antes", values: [15000], display: "$15.000" },
          { label: "Con alza", values: [15000, 1500], display: "$16.500" },
        ],
        highlight: 1,
        badgeTitle: "Aumento 10 %",
        badge: "15.000 + 1.500 = $16.500",
      },
      eq: "15.000 + 1.500 = {{$16.500}}",
    },
    {
      say: "Ojo con no quedarse a medias: si te preguntan el total a pagar con propina o con alza, no entregues solo el aumento; súmalo a la cuenta original antes de responder.",
      visual: {
        type: "cards",
        items: [{ icon: "⚠️", title: "Aumento ≠ total final", text: "1.500 es el alza · 15.000 + 1.500 = 16.500 es la cuenta nueva" }],
      },
      eq: "",
    },
    {
      say: "Recuerda la boleta en barras: el diez por ciento es un trozo de la barra, la propina o el alza se pega encima, y después la barra completa se parte parejo entre las personas.",
      visual: {
        type: "list",
        title: "La Boleta en Barras",
        items: [
          "🛒 10 % = 1 bloque de 10 (divide por 10).",
          "➕ Propina o alza: calcula el porcentaje y súmalo al total.",
          "➗ Repartir en partes iguales: divide por la cantidad de personas.",
          "📈 Revisa si te piden el recargo o el total final.",
        ],
      },
    },
  ],
};
