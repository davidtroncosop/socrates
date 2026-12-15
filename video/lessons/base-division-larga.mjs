// Metáfora: El Reparto de Billetes — reparte primero las centenas ($100), canjea
// lo que sobra por decenas ($10) y unidades ($1), y escribe 0 si no alcanza.
const STEPS_738 = [
  { col: 0, take: "7", qDigit: "2", sub: "6", rem: "1", mult: 2, sideNote: "3 cabe 2 veces en 7  (3 × 2 = 6)" },
  { col: 1, take: "13", broughtDown: "3", qDigit: "4", sub: "12", rem: "1", mult: 4, sideNote: "Bajo el 3 → 13  (3 × 4 = 12)" },
  { col: 2, take: "18", broughtDown: "8", qDigit: "6", sub: "18", rem: "0", mult: 6, sideNote: "Bajo el 8 → 18  (3 × 6 = 18)" },
];

const STEPS_618 = [
  { col: 0, take: "6", qDigit: "1", sub: "6", rem: "0", mult: 1, sideNote: "6 cabe 1 vez en 6  (6 × 1 = 6)" },
  { col: 1, take: "01", broughtDown: "1", qDigit: "0", sub: "0", rem: "1", zeroTrap: true, sideNote: "Bajo el 1: ¡1 < 6! → escribe 0" },
  { col: 2, take: "18", broughtDown: "8", qDigit: "3", sub: "18", rem: "0", mult: 3, sideNote: "Bajo el 8 → 18  (6 × 3 = 18)" },
];

export default {
  id: "base-division-larga",
  title: "División larga paso a paso",
  grade: "6° Básico",
  beats: [
    {
      say: "La división larga consiste en repartir un número grande cifra por cifra, desde las centenas hasta las unidades. Antes de partir, recuerda sus cuatro partes: el dividendo es el total que repartes, el divisor en cuántas partes, el cociente lo que toca a cada uno y el resto lo que sobra.",
      visual: { type: "longdiv", mode: "parts", dividend: "738", divisor: 3, quotient: "246", remainder: "0" },
      eq: "738 : 3 = 246",
    },
    {
      say: "Para entender por qué funciona el método del cuaderno, imagina el reparto de billetes: setecientos treinta y ocho son siete billetes de cien, tres monedas de diez y ocho de uno. Repartes primero las centenas y cada billete que sobra se canjea por diez del lugar siguiente.",
      visual: {
        type: "tokens",
        size: 56,
        groups: [
          { tile: "100", count: 2, label: "amigo 1", cols: 2 },
          { tile: "100", count: 2, label: "amigo 2", cols: 2 },
          { tile: "100", count: 2, label: "amigo 3", cols: 2 },
          { tile: "100", count: 1, label: "sobra 1 → 10 de diez", debt: true, cols: 1 },
        ],
      },
      eq: "738 = 7 de 100 · 3 de 10 · 8 de 1",
    },
    {
      say: "Ahora haz la cuenta escrita en el cuaderno con la tabla del tres al lado. Toma la primera cifra: el siete. ¿Cuántas veces cabe el tres en siete sin pasarse? Dos, porque tres por dos es seis. Escribes dos en el cociente, restas seis y sobra uno.",
      visual: { type: "longdiv", dividend: "738", divisor: 3, steps: STEPS_738, activeStep: 0 },
      eq: "Paso 1: 7 : 3 = {{2}}  (sobra 1)",
    },
    {
      say: "Segundo paso: baja la cifra siguiente —el tres— justo al lado del uno que sobró y se forma el trece. Mira la tabla del tres: tres por cuatro es doce. Escribes cuatro en el cociente, restas doce y sobra uno.",
      visual: { type: "longdiv", dividend: "738", divisor: 3, steps: STEPS_738, activeStep: 1 },
      eq: "Paso 2: bajo el 3 → 13 : 3 = {{4}}  (sobra 1)",
    },
    {
      say: "Tercer paso: baja el ocho al lado del uno y se forma dieciocho. En la tabla del tres, tres por seis es dieciocho exacto. Escribes seis en el cociente, restas dieciocho, queda cero de resto y cierras la división. Comprobamos: doscientos cuarenta y seis por tres da setecientos treinta y ocho.",
      visual: {
        type: "longdiv",
        dividend: "738",
        divisor: 3,
        steps: STEPS_738,
        activeStep: 2,
        done: true,
        check: "Comprobación: 246 · 3 + 0 = 738 ✓",
      },
      eq: "738 : 3 = {{246}}   (resto 0)",
    },
    {
      say: "Cuidado con la trampa del cero intermedio en seiscientos dieciocho dividido en seis: seis cabe una vez en seis y sobra cero; luego bajas el uno, y como el seis no cabe en uno, tienes que escribir cero en el cociente antes de bajar el ocho para formar dieciocho y sacar tres. El resultado es ciento tres, nunca trece.",
      visual: {
        type: "longdiv",
        dividend: "618",
        divisor: 6,
        steps: STEPS_618,
        activeStep: 2,
        done: true,
        check: "Trampa evitada: 103 · 6 = 618 ✓  (no 13)",
      },
      eq: "618 : 6 = {{103}}   ⚠️ ¡No olvides el 0!",
    },
    {
      say: "Recuerda el reparto de billetes en el cuaderno: divide de izquierda a derecha usando la tabla del divisor, baja una cifra cada vez, escribe cero cuando no alcance y comprueba multiplicando cociente por divisor más resto.",
      visual: {
        type: "list",
        title: "El Reparto de Billetes",
        items: [
          "📦 Divide de izquierda a derecha con la tabla del divisor al lado.",
          "⬇️ Resta, baja la cifra siguiente y repite hasta terminar.",
          "0️⃣ Si al bajar una cifra no alcanza, escribe 0 en el cociente.",
          "✖️ Comprueba siempre: cociente · divisor + resto = dividendo.",
        ],
      },
      eq: "",
    },
  ],
};
