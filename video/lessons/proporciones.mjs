// Metáfora: El Valor de Uno (k) — encoge el total a 1 unidad en la barra y luego
// escala en barras 3D para cualquier cantidad proporcional.
export default {
  id: "proporciones",
  title: "Proporcionalidad directa y regla de tres",
  grade: "7° Básico",
  beats: [
    {
      say: "La proporcionalidad directa es una relación donde dos cantidades crecen o bajan al mismo ritmo manteniendo siempre el mismo cociente. Si tres cuadernos cuestan seis mil pesos, el truco maestro es buscar primero el valor de uno: seis mil dividido en tres da dos mil pesos por cuaderno.",
      visual: {
        type: "bar",
        total: "3 cuadernos = $6.000",
        parts: 3,
        filled: 1,
        partLabel: "$2.000",
        caption: "Primero encoge a 1 unidad: k = $2.000",
      },
      eq: "6.000 ÷ 3 = {{$2.000}}",
    },
    {
      say: "Con el valor de uno en la mano, calcular cinco cuadernos es inmediato: multiplicas dos mil por cinco y obtienes diez mil pesos. Fíjate cómo las barras crecen en escalera pareja.",
      visual: {
        type: "bars3d",
        bars: [
          { label: "1 cuaderno", value: 2000, display: "$2.000", color: "amber" },
          { label: "3 cuadernos", value: 6000, display: "$6.000", color: "blue" },
          { label: "5 cuadernos", value: 10000, display: "$10.000", color: "green" },
        ],
        highlight: 2,
        badgeTitle: "Constante k",
        badge: "y = 2.000 · x",
      },
      eq: "5 · 2.000 = {{$10.000}}",
    },
    {
      say: "En una tabla proporcional, el cociente entre el precio y la cantidad nunca cambia: dos mil entre uno, seis mil entre tres y diez mil entre cinco siempre dan la misma constante k igual a dos mil.",
      visual: {
        type: "table",
        headers: ["Cuadernos (x)", "Precio (y)", "Cociente y ÷ x"],
        rows: [
          ["1", "$2.000", "$2.000"],
          ["3", "$6.000", "$2.000"],
          ["5", "$10.000", "{{$2.000}}"],
        ],
        highlight: 2,
      },
      eq: "y ÷ x = k = {{2.000}}",
    },
    {
      say: "Con ecuaciones funciona igual. Si equis dividido en cinco es siete, significa que una de cinco partes vale siete; entonces el total equis vale cinco veces siete, treinta y cinco.",
      visual: {
        type: "bars3d",
        bars: [
          { label: "1 parte", value: 7, display: "7", color: "amber" },
          { label: "5 partes (x)", value: 35, display: "35", color: "blue" },
        ],
        highlight: 1,
        badgeTitle: "x ÷ 5 = 7",
        badge: "x = 7 · 5 = 35",
      },
      eq: "x ÷ 5 = 7  →  x = {{35}}",
    },
    {
      say: "Y al revés: si seis unidades valen cuarenta y ocho, buscar equis es volver al valor de uno dividiendo por seis. Cuarenta y ocho dividido en seis da ocho.",
      visual: {
        type: "lines",
        lines: ["6x = 48  (6 unidades valen 48)", "Valor de 1:  x = 48 [[÷ 6]] = {{8}}"],
      },
      eq: "",
    },
    {
      say: "Recuerda el valor de uno: divide primero para encontrar cuánto vale una sola unidad, multiplica por lo que necesites y verifica que el cociente se mantenga constante.",
      visual: {
        type: "list",
        title: "El Precio de Uno",
        items: [
          "1️⃣ Primero busca el valor de 1 unidad (constante k).",
          "✖️ Multiplica k por la cantidad que te piden.",
          "➗ En proporcionalidad directa, el cociente y ÷ x no cambia.",
          "📈 Al doble de unidades le corresponde el doble de valor.",
        ],
      },
    },
  ],
};
