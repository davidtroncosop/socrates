// Metáfora: La Bandeja que se Copia Entera — halla por cuánto se multiplican los invitados y multiplica cada ingrediente.
// de ingredientes crecen o se achican por el mismo factor (o pasan por 1 porción).
export default {
  id: "problemas-recetas",
  title: "Problemas: recetas",
  grade: "7° Básico",
  beats: [
    {
      say: "Escalar una receta consiste en multiplicar o dividir todos los ingredientes por el mismo factor para mantener la proporción según las personas. Una receta para cuatro personas usa tres huevos y doscientos gramos de harina. Si llegan ocho personas, el doble, no sumas cuatro gramos ni cuatro huevos: multiplicas toda la receta por dos y la harina sube a cuatrocientos gramos.",
      visual: {
        type: "bars3d",
        bars: [
          { label: "Para 2 (÷2)", value: 100, display: "100 g", color: "slate" },
          { label: "Para 4 (base)", value: 200, display: "200 g", color: "blue" },
          { label: "Para 8 (×2)", value: 400, display: "400 g", color: "green" },
        ],
        highlight: 2,
        badgeTitle: "Mismo factor",
        badge: "4 → 8 (× 2): 200 · 2 = 400 g",
      },
      eq: "4 → 8 personas (× 2)  →  {{400 g}}",
    },
    {
      say: "Piensa en una bandeja que se copia entera: no copias solo un ingrediente, copias la bandeja completa. Todos los ingredientes obedecen al mismo factor. Para dos personas divides todo por dos; para ocho personas duplicas huevos y harina juntos para conservar el sabor.",
      visual: {
        type: "table",
        headers: ["Personas", "Factor", "Huevos", "Harina"],
        rows: [
          ["2", "÷ 2", "1,5", "100 g"],
          ["4 (base)", "× 1", "3", "200 g"],
          ["8", "× 2", "{{6}}", "{{400 g}}"],
        ],
        highlight: 2,
      },
      eq: "",
    },
    {
      say: "¿Y si cocinas para seis personas, que no es múltiplo directo de cuatro? Usa la máquina de la porción individual: primero divides doscientos gramos entre cuatro para saber cuánto usa una persona, cincuenta gramos, y luego multiplicas por seis: trescientos gramos.",
      visual: {
        type: "machine",
        input: "200 g",
        ops: [
          { tag: "para 1", name: "÷ 4", out: "50 g" },
          { tag: "para 6", name: "· 6", out: "300 g" },
        ],
        label: "Paso a 1 persona (50 g) y luego escalo a 6 (300 g)",
      },
      eq: "200 ÷ 4 · 6 = {{300 g}}",
    },
    {
      say: "En barras ves la escalera perfecta de cincuenta en cincuenta gramos: una persona usa cincuenta, cuatro usan doscientos y seis personas usan exactamente trescientos gramos.",
      visual: {
        type: "bars3d",
        bars: [
          { label: "1 persona", value: 50, display: "50 g", color: "amber" },
          { label: "4 personas", value: 200, display: "200 g", color: "blue" },
          { label: "6 personas", value: 300, display: "300 g", color: "green" },
        ],
        highlight: 2,
        badgeTitle: "Valor de 1 porción",
        badge: "50 g por persona",
      },
      eq: "6 · 50 g = {{300 g}}",
    },
    {
      say: "Ojo con el error típico de sumar la diferencia: pasar de cuatro a seis personas no significa sumar dos gramos ni dos huevos. En recetas siempre se multiplica o divide en proporción.",
      visual: {
        type: "cards",
        items: [{ icon: "⚠️", title: "Se multiplica, nunca se suma", text: "Cambiar de 4 a 6 personas multiplica por 1,5, no suma +2" }],
      },
      eq: "",
    },
    {
      say: "Recuerda la bandeja que se copia entera: busca por cuánto se multiplican los invitados y multiplica cada ingrediente por ese mismo número; si no es exacto, calcula primero para una persona.",
      visual: {
        type: "list",
        title: "La Bandeja que se Copia Entera",
        items: [
          "✖️ Más personas: multiplica cada ingrediente por el mismo factor.",
          "➗ Menos personas: divide cada ingrediente por el mismo factor.",
          "1️⃣ Si el factor no es directo, calcula primero para 1 persona.",
          "⚖️ Nunca sumes la diferencia de personas a los ingredientes.",
        ],
      },
    },
  ],
};
