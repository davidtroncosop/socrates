// Metáfora: La Barra del Sueldo — del bruto se cortan trozos (AFP, salud, impuesto); lo que queda es el líquido.
// la que se recortan los descuentos legales; en compras, el IVA agrega +19 %.
export default {
  id: "sueldo-impuestos",
  title: "Sueldo e impuestos",
  grade: "4° Medio",
  beats: [
    {
      say: "Imagina tu sueldo bruto como una barra o torta entera de ochocientos mil pesos antes de cortar tajadas: esa es la barra completa del cien por ciento antes de descuentos, y de ahí se recortan dos bloques legales, salud y AFP.",
      visual: {
        type: "bars3d",
        stacked: true,
        series: ["Líquido (82 %)", "AFP (11 %)", "Salud (7 %)"],
        bars: [
          {
            label: "Bruto $800.000",
            values: [656, 88, 56],
            display: "$800.000",
          },
        ],
        badgeTitle: "Descuentos 18 %",
        badge: "Queda 82 % líquido",
      },
      eq: "Sueldo bruto = $800.000",
    },
    {
      say: "Desarmemos la barra: el siete por ciento de salud son cincuenta y seis mil pesos, y el once por ciento de AFP son ochenta y ocho mil. Al restar ese dieciocho por ciento, llega a tu cuenta el ochenta y dos por ciento: seiscientos cincuenta y seis mil pesos líquidos.",
      visual: {
        type: "bars3d",
        bars: [
          { label: "Bruto", value: 800, display: "$800.000", color: "blue" },
          { label: "Salud 7 %", value: 56, display: "−$56.000", color: "red" },
          { label: "AFP 11 %", value: 88, display: "−$88.000", color: "amber" },
          { label: "Líquido", value: 656, display: "$656.000", color: "green" },
        ],
        highlight: 3,
        badgeTitle: "Atajo directo",
        badge: "800.000 · 0,82",
      },
      eq: "800.000 · 0,82 = {{$656.000}}",
    },
    {
      say: "Fíjate en la proporción: si tus descuentos legales suman cerca de un dieciocho por ciento, multiplicar el sueldo bruto por cero coma ochenta y dos te da el líquido en un solo paso.",
      visual: {
        type: "bar",
        total: "Bruto $800.000 (100 %)",
        parts: 10,
        filled: 8,
        partLabel: "10 %",
        caption: "Descuentas ~18 % y recibes 82 % en tu cuenta",
      },
      eq: "",
    },
    {
      say: "En las compras ocurre el movimiento contrario: al precio neto se le suma un diecinueve por ciento de IVA. Un artículo de treinta mil neto paga cinco mil setecientos de IVA y queda en treinta y cinco mil setecientos.",
      visual: {
        type: "bars3d",
        stacked: true,
        series: ["Neto (100 %)", "IVA (+19 %)"],
        bars: [
          { label: "Precio neto", values: [30000], colors: ["blue"], display: "$30.000" },
          { label: "Con IVA", values: [30000, 5700], colors: ["blue", "amber"], display: "$35.700" },
        ],
        highlight: 1,
        badgeTitle: "IVA 19 %",
        badge: "30.000 · 1,19",
      },
      eq: "30.000 · 1,19 = {{$35.700}}",
    },
    {
      say: "No confundas los factores: un descuento de sueldo se resta del cien por ciento y multiplica por menos de uno, como cero coma ochenta y dos; el IVA se suma y multiplica por uno coma diecinueve.",
      visual: {
        type: "cards",
        items: [{ icon: "⚠️", title: "Recorte vs recargo", text: "Descuento 18 % → × 0,82   ·   IVA +19 % → × 1,19" }],
      },
      eq: "",
    },
    {
      say: "Recuerda la barra del sueldo: el bruto es la barra completa, de ella se cortan los trozos de salud y AFP, y lo que queda es el líquido. El IVA va al revés: se agrega un trozo de diecinueve por ciento sobre el precio neto.",
      visual: {
        type: "list",
        title: "La Barra del Sueldo",
        items: [
          "📉 Sueldo líquido = Bruto − descuentos (salud 7 % + AFP).",
          "✖️ Con 18 % de descuentos: Líquido = Bruto · 0,82.",
          "🛒 IVA = 19 % del precio neto.",
          "⚖️ Precio final con IVA = Neto · 1,19.",
        ],
      },
    },
  ],
};
