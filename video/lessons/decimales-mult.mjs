// Metáfora: El Tobogán de la Coma — por 10 la coma corre a la derecha; al dividir por 10, a la izquierda.
export default {
  id: "decimales-mult",
  title: "Multiplicar y dividir decimales",
  grade: "6° Básico",
  beats: [
    {
      say: "Imagina cortar tres tiras de cinta de cero coma cuatro metros cada una. Cero coma cuatro son cuatro décimas, así que tres tiras juntas son doce décimas.",
      visual: { type: "bar", total: "1 entero", parts: 10, filled: 4, partLabel: "0,1", caption: "0,4 = 4 décimas" },
      eq: "0,4 · 3",
    },
    {
      say: "Doce décimas forman un entero completo y dos décimas: uno coma dos metros.",
      visual: { type: "lines", lines: ["4 · 3 = 12 décimas", "12 décimas = {{1,2}}"] },
      eq: "0,4 · 3 = 1,2",
    },
    {
      say: "El truco rápido: multiplica sin la coma, cuatro por tres doce, y después devuelve la coma contando los decimales. Ojo: si olvidas devolverla, doce es diez veces más grande que uno coma dos.",
      visual: { type: "lines", lines: ["0,4 → 4", "4 · 3 = 12", "1 decimal → {{1,2}}"] },
      eq: "",
    },
    {
      say: "Y con diez funciona el tobogán de la coma: al multiplicar por diez la coma se desliza un lugar a la derecha, así que dos coma cinco por diez es veinticinco; al dividir por diez, corre a la izquierda.",
      visual: { type: "lines", lines: ["2,5 · 10 = {{25}} (derecha)", "2,5 ÷ 10 = {{0,25}} (izquierda)"] },
    },
    {
      say: "Para dividir decimales por un entero, reparte por partes. En cuatro coma ocho dividido en cuatro: cuatro enteros dan uno para cada uno y ocho décimas dan dos décimas, uno coma dos.",
      visual: { type: "lines", lines: ["4 enteros ÷ 4 = 1", "8 décimas ÷ 4 = 2 décimas", "4,8 ÷ 4 = {{1,2}}"] },
    },
    {
      say: "Probemos con uno coma cinco por tres: multiplica quince por tres, cuarenta y cinco; cuenta un decimal y pon la coma: cuatro coma cinco.",
      visual: { type: "lines", lines: ["Paso 1: 15 · 3 = 45", "Paso 2: 1,5 tiene 1 decimal", "Paso 3: {{4,5}}"] },
      eq: "",
    },
    {
      say: "Recuerda el tobogán de la coma: por diez la coma corre a la derecha y al dividir por diez a la izquierda; con otros números, multiplica sin la coma y devuélvela contando todos los decimales.",
      visual: {
        type: "list",
        title: "El Tobogán de la Coma",
        items: ["➡️ Por 10, la coma corre a la derecha; ÷ 10, a la izquierda.", "✖️ Multiplica sin la coma y cuenta los decimales.", "➗ Para dividir por un entero, reparte enteros y décimas."],
      },
    },
  ],
};
