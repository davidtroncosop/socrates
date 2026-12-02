// Metáfora: cambiar la base es cambiar el tamaño del salto en la escalera multiplicativa.
export default {
  id: "logaritmo-base",
  title: "La base de un logaritmo",
  grade: "2° Medio",
  beats: [
    {
      say: "En un logaritmo, la base es el número que se multiplica en cada paso. En base tres: tres, nueve, veintisiete. Como diste tres pasos, logaritmo en base tres de veintisiete es tres.",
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
      say: "Pero no cualquier número sirve como base: tiene que ser positiva y distinta de uno. Con base uno, uno por uno siempre da uno y el ascensor jamás se mueve.",
      visual: { type: "cards", items: [{ icon: "🚫", title: "Base > 0 y base ≠ 1", text: "1ⁿ = 1 siempre: jamás alcanza otros números" }] },
      eq: "",
    },
    {
      say: "En base diez, cada paso agrega un cero hacia arriba, y hacia abajo corre la coma un lugar. Así, una milésima es diez a la menos tres: su logaritmo es menos tres.",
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
      say: "Si tu calculadora solo tiene base diez, puedes cambiar cualquier base dividiendo dos logaritmos: el del número arriba y el de la base abajo.",
      visual: { type: "lines", lines: ["Cambio de base:", "log_b(N) = {{log N ÷ log b}}", "log₅ 125 = log 125 ÷ log 5 = {{3}}"] },
      eq: "log_b N = {{log N ÷ log b}}",
    },
    {
      say: "Recuerda: la base es el factor que se repite, debe ser positiva y distinta de uno, y para cambiar de base divides el logaritmo del número por el logaritmo de la base.",
      visual: {
        type: "list",
        title: "La base de un logaritmo",
        items: ["🧱 Base > 0 y base ≠ 1.", "📉 Números entre 0 y 1 dan logaritmo negativo.", "➗ Cambio de base: log_b(N) = log(N) ÷ log(b)."],
      },
      eq: "",
    },
  ],
};
