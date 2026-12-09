// Metáfora: El Ascensor de los ×10 — cada piso multiplica por 10: el exponente es el piso.
// por 10 (cubito → barra → placa) y agrega un cero en la escalera.
export default {
  id: "potencias-10",
  title: "Potencias de 10",
  grade: "7° Básico",
  beats: [
    {
      say: "Imagina un ascensor donde cada piso multiplica por diez: en el piso cero hay un cubito que vale uno; en el piso uno, una barra de diez; en el piso dos, una placa de cien. El exponente es el piso.",
      visual: {
        type: "blocks3d",
        mode: "base10",
        powers: [0, 1, 2],
        focus: 1,
      },
      eq: "10¹ = 10  ·  10² = {{100}}",
    },
    {
      say: "Fíjate en la placa de cien: diez al cuadrado es diez por diez, cien, un uno con dos ceros. Cada piso que subes multiplica por diez y agrega un cero.",
      visual: {
        type: "blocks3d",
        mode: "base10",
        powers: [0, 1, 2],
        focus: 2,
      },
      eq: "10² = 10 · 10 = {{100}}",
    },
    {
      say: "En el ascensor de los por diez no hace falta dibujar tantos bloques: diez elevado a cinco es un uno con cinco ceros, cien mil; y diez elevado a siete son diez millones.",
      visual: {
        type: "powerladder",
        base: "10",
        direction: "up",
        steps: [
          { expr: "10⁷", val: "10.000.000" },
          { expr: "10⁵", val: "100.000" },
          { expr: "10²", val: "100" },
          { expr: "10¹", val: "10" },
          { expr: "10⁰", val: "1" },
        ],
        arrows: ["× 100", "× 1.000", "× 10", "× 10"],
        focus: 1,
        badgeTitle: "Cada piso ×10",
        badge: "Exponente = ceros",
      },
      eq: "",
    },
    {
      say: "Cuidado con el error más común: diez al cuadrado no es diez por dos. Nunca multipliques la base por el exponente; el exponente cuenta cuántas veces se multiplica el diez.",
      visual: {
        type: "cards",
        items: [{ icon: "⚠️", title: "10² no es 20", text: "Es 10 · 10 = 100 (un 1 seguido de 2 ceros)" }],
      },
    },
    {
      say: "Esto sirve para escribir números enormes en corto. Ochocientos mil es ocho por cien mil, o sea ocho por diez a la cinco. Y cincuenta millones es cinco por diez a la siete.",
      visual: {
        type: "lines",
        lines: ["800.000 = 8 · 100.000 = 8 · {{10⁵}}", "50.000.000 = 5 · {{10⁷}}"],
      },
      eq: "Notación científica",
    },
    {
      say: "Recuerda el ascensor de los por diez: cada piso multiplica por diez y agrega un cero, el exponente es el piso, jamás se multiplica la base por el exponente, y así abrevias números gigantes.",
      visual: {
        type: "list",
        title: "El Ascensor de los ×10",
        items: [
          "🔟 En 10ⁿ, el exponente n dice cuántos ceros van después del 1.",
          "🪜 Cada peldaño hacia arriba multiplica por 10.",
          "🚫 10² = 100, nunca 10 · 2 = 20.",
          "🚀 Separa la cifra y cuenta los ceros: 800.000 = 8 · 10⁵.",
        ],
      },
      eq: "",
    },
  ],
};
