// Metáfora: El Zoom de los Ceros — cada potencia de 10 multiplica la escala
// por 10 (cubito → barra → placa) y agrega un cero en la escalera.
export default {
  id: "potencias-10",
  title: "Potencias de 10",
  grade: "7° Básico",
  beats: [
    {
      say: "Una potencia de diez es un zoom multiplicativo: partimos con un cubito que vale uno, lo multiplicamos por diez para formar una barra de diez, y diez barras forman una placa de cien.",
      visual: {
        type: "blocks3d",
        mode: "base10",
        powers: [0, 1, 2],
        focus: 1,
      },
      eq: "10¹ = 10  ·  10² = {{100}}",
    },
    {
      say: "Fíjate en la placa de cien: diez al cuadrado es diez por diez, cien, un uno con dos ceros. Cada vez que subes el exponente en uno, el zoom multiplica por diez y agrega un cero.",
      visual: {
        type: "blocks3d",
        mode: "base10",
        powers: [0, 1, 2],
        focus: 2,
      },
      eq: "10² = 10 · 10 = {{100}}",
    },
    {
      say: "En la escalera del zoom no hace falta dibujar tantos bloques: diez elevado a cinco es un uno con cinco ceros, cien mil; y diez elevado a siete son diez millones.",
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
        badgeTitle: "Zoom ×10",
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
      say: "Recuerda el zoom de los ceros: cada paso de la potencia de diez multiplica por diez y suma un cero, jamás multiplica por el exponente, y te permite abreviar números gigantes.",
      visual: {
        type: "list",
        title: "El Zoom de los Ceros",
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
