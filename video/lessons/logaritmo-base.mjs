// Metáfora: El Tamaño del Salto — la base fija el salto del ascensor: base 10 multiplica ×10; base 2, ×2.
export default {
  id: "logaritmo-base",
  title: "La base de un logaritmo",
  grade: "2° Medio",
  beats: [
    {
      say: "La base de un logaritmo indica el número positivo distinto de uno que se eleva a un exponente para obtener el argumento. Imagina un ascensor donde la base fija el tamaño del salto: en base tres saltas tres, nueve, veintisiete; como diste tres saltos, logaritmo en base tres de veintisiete es tres.",
      visual: {
        type: "powerladder",
        base: "3",
        direction: "up",
        steps: [
          { expr: "3⁰", val: "1" },
          { expr: "3¹", val: "3" },
          { expr: "3²", val: "9" },
          { expr: "3³", val: "27" },
        ],
        focus: 3,
        badgeTitle: "Base 3",
        badge: "log₃ 27 = 3",
      },
      eq: "3³ = 27  ⇒  {{log₃ 27 = 3}}",
    },
    {
      say: "Pero no cualquier salto funciona: la base tiene que ser positiva y distinta de uno. Con base uno, uno por uno siempre da uno y el ascensor jamás se mueve de piso.",
      visual: { type: "cards", items: [{ icon: "🚫", title: "Base > 0 y base ≠ 1", text: "1ⁿ = 1 siempre: jamás alcanza otros números" }] },
      eq: "",
    },
    {
      say: "En el ascensor de base diez, cada salto hacia arriba multiplica por diez y hacia abajo divide por diez corriendo la coma. Así, una milésima es diez a la menos tres: su logaritmo es menos tres.",
      visual: {
        type: "powerladder",
        base: "10",
        direction: "down",
        steps: [
          { expr: "10¹", val: "10" },
          { expr: "10⁰", val: "1" },
          { expr: "10⁻¹", val: "0,1" },
          { expr: "10⁻²", val: "0,01" },
          { expr: "10⁻³", val: "0,001" },
        ],
        focus: 4,
        badgeTitle: "Menor que 1",
        badge: "log 0,001 = −3",
      },
      eq: "0,001 = 10⁻³  ⇒  {{log 0,001 = −3}}",
    },
    {
      say: "Si tu calculadora solo tiene el ascensor de base diez, puedes cambiar de base dividiendo dos logaritmos: el del número arriba y el de la base abajo.",
      visual: { type: "lines", lines: ["Cambio de base:", "log_b(N) = {{log N ÷ log b}}", "log₅ 125 = log 125 ÷ log 5 = {{3}}"] },
      eq: "log_b N = {{log N ÷ log b}}",
    },
    {
      say: "Recuerda el tamaño del salto: la base fija por cuánto multiplica el ascensor en cada piso —por diez en base diez, por dos en base dos—, debe ser positiva y distinta de uno, y cambias de base dividiendo logaritmo del número por logaritmo de la base.",
      visual: {
        type: "list",
        title: "El Tamaño del Salto",
        items: ["🛗 La base fija el salto: ×10 en base 10, ×2 en base 2.", "🧱 Base siempre > 0 y ≠ 1.", "➗ Cambio de base: log_b(N) = log(N) ÷ log(b)."],
      },
      eq: "",
    },
  ],
};
