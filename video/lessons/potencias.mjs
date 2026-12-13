// Metáfora: Multiplicar es Subir Pisos — con igual base, multiplicar sube pisos (suma exponentes) y dividir los baja.
const sheets = (count, label) => ({ type: "tokens", size: 110, groups: [{ paper: true, count, label, cols: Math.min(count, 4) }] });

export default {
  id: "potencias",
  title: "Potencias y propiedades de exponentes",
  grade: "8° Básico",
  beats: [
    {
      say: "Una potencia es una multiplicación repetida de la misma base tantas veces como indica el exponente. Imagina un ascensor donde cada piso multiplica por dos: en el piso cero tienes una hoja, y cada piso que subes las hojas se duplican.",
      visual: { type: "cards", items: [{ icon: "🛗", title: "Cada piso multiplica por 2", text: "El exponente es el piso: 2³ es subir 3 pisos" }] },
    },
    { say: "Piso uno: dos hojas.", visual: sheets(2, "una vez: 2") },
    { say: "Piso dos: dos por dos, cuatro hojas.", visual: sheets(4, "dos veces: 2 · 2 = 4") },
    {
      say: "Piso tres: tres doses multiplicados, ocho hojas. Eso es dos elevado a tres: la base dos es lo que multiplica cada piso, y el exponente tres es el piso. Ojo: no es dos por tres.",
      visual: sheets(8, "tres veces: 2 · 2 · 2 = 8"),
      eq: "2³ = 8",
    },
    {
      say: "Si subes tres pisos y después cuatro pisos más, en total subiste siete pisos: los pisos se suman. Por eso, al multiplicar potencias de igual base, los exponentes se suman: dos elevado a siete, ciento veintiocho.",
      visual: {
        type: "powerladder",
        base: "2",
        direction: "up",
        steps: [
          { expr: "2⁷", val: "128" },
          { expr: "2³", val: "8" },
          { expr: "2⁰", val: "1" },
        ],
        arrows: ["× 2⁴ (4 pisos más)", "× 2³ (3 pisos)"],
        focus: 0,
        badgeTitle: "3 + 4 = 7 pisos",
        badge: "2³ · 2⁴ = 2⁷",
      },
      eq: "2³ · 2⁴ = 2⁷ = {{128}}",
    },
    {
      say: "¿Y al dividir potencias de igual base? Dividir es bajar pisos: cada factor igual arriba y abajo se cancela.",
      visual: { type: "cards", items: [{ icon: "↩️", title: "Dividir acorta la fila", text: "Cada división por la base tacha un factor igual" }] },
    },
    {
      say: "En el ascensor del seis: seis al cubo, dividido en seis, es subir tres pisos y bajar uno. Quedas en el piso dos: seis al cuadrado, treinta y seis. Los exponentes se restan.",
      visual: {
        type: "powerladder",
        base: "6",
        direction: "down",
        steps: [
          { expr: "6³", val: "216" },
          { expr: "6²", val: "36" },
        ],
        arrows: ["÷ 6 (deshaces 1 uso)"],
        focus: 1,
        badgeTitle: "3 − 1 = 2 pisos",
        badge: "6³ ÷ 6¹ = 6²",
      },
      eq: "6³ ÷ 6 = 6² = {{36}}",
    },
    {
      say: "¿Y una potencia de una potencia? Tres al cuadrado, elevado al cuadrado, es subir dos pisos, dos veces: dos más dos, cuatro pisos. Los exponentes se multiplican: tres a la cuarta, ochenta y uno.",
      visual: { type: "lines", lines: ["(3²)² = 3² · 3²", "= 3⁴ = {{81}}"] },
    },
    {
      say: "Recuerda: multiplicar es subir pisos. Con igual base, multiplicar sube pisos y suma los exponentes; dividir los baja y los resta; y potencia de potencia multiplica los exponentes.",
      visual: {
        type: "list",
        title: "Multiplicar es Subir Pisos",
        items: ["✖️ Multiplicar igual base: junta filas (suma exponentes).", "➗ Dividir igual base: tacha factores (resta exponentes).", "🔁 Potencia de potencia: multiplica los exponentes."],
      },
    },
  ],
};
