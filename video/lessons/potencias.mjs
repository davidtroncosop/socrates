// Metáfora: La Fila de Factores — con igual base, multiplicar junta filas (suma exponentes) y dividir los resta.
const sheets = (count, label) => ({ type: "tokens", size: 110, groups: [{ paper: true, count, label, cols: Math.min(count, 4) }] });

export default {
  id: "potencias",
  title: "Potencias y propiedades de exponentes",
  grade: "8° Básico",
  beats: [
    {
      say: "Imagina una máquina duplicadora que arma una fila de factores iguales: cada vez que la usas, multiplica tus hojas por dos. Empiezas con una hoja.",
      visual: { type: "cards", items: [{ icon: "🖨️", title: "La Fila de Factores", text: "Cada uso agrega un 2 a la fila de multiplicaciones" }] },
    },
    { say: "La usas una vez: dos hojas.", visual: sheets(2, "una vez: 2") },
    { say: "Dos veces: dos por dos, cuatro hojas.", visual: sheets(4, "dos veces: 2 · 2 = 4") },
    {
      say: "Tres veces: una fila de tres doses multiplicados da ocho hojas. Eso es dos elevado a tres: la base dos es el factor que se repite, y el exponente tres cuenta cuántos van en la fila. Ojo: no es dos por tres.",
      visual: sheets(8, "tres veces: 2 · 2 · 2 = 8"),
      eq: "2³ = 8",
    },
    {
      say: "Si la usas tres veces, y después cuatro veces más, en total la usaste siete veces: subes siete pisos en la escalera del dos. Por eso, al multiplicar potencias de igual base, los exponentes se suman: dos elevado a siete, ciento veintiocho.",
      visual: {
        type: "powerladder",
        base: "2",
        direction: "up",
        steps: [
          { expr: "2⁷", val: "128" },
          { expr: "2³", val: "8" },
          { expr: "2⁰", val: "1" },
        ],
        arrows: ["× 2⁴ (4 usos más)", "× 2³ (3 usos)"],
        focus: 0,
        badgeTitle: "3 + 4 = 7 usos",
        badge: "2³ · 2⁴ = 2⁷",
      },
      eq: "2³ · 2⁴ = 2⁷ = {{128}}",
    },
    {
      say: "¿Y al dividir potencias de igual base? Cada factor igual arriba y abajo se cancela y acorta la fila.",
      visual: { type: "cards", items: [{ icon: "↩️", title: "Dividir acorta la fila", text: "Cada división por la base tacha un factor igual" }] },
    },
    {
      say: "Con una máquina que multiplica por seis: seis al cubo, dividido en seis, es usarla tres veces y deshacer una. Bajas un piso: quedan dos usos, seis al cuadrado, treinta y seis. Los exponentes se restan.",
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
        badgeTitle: "3 − 1 = 2 usos",
        badge: "6³ ÷ 6¹ = 6²",
      },
      eq: "6³ ÷ 6 = 6² = {{36}}",
    },
    {
      say: "¿Y una potencia de una potencia? Tres al cuadrado, elevado al cuadrado, es usar dos veces la máquina de tres al cuadrado: dos más dos, cuatro usos. Los exponentes se multiplican: tres a la cuarta, ochenta y uno.",
      visual: { type: "lines", lines: ["(3²)² = 3² · 3²", "= 3⁴ = {{81}}"] },
    },
    {
      say: "Recuerda la fila de factores: con igual base, multiplicar junta filas sumando exponentes, dividir tacha factores restando exponentes, y potencia de potencia multiplica los exponentes.",
      visual: {
        type: "list",
        title: "La Fila de Factores",
        items: ["✖️ Multiplicar igual base: junta filas (suma exponentes).", "➗ Dividir igual base: tacha factores (resta exponentes).", "🔁 Potencia de potencia: multiplica los exponentes."],
      },
    },
  ],
};
