// Metáfora: Décimas que se Vuelven Enteros — ×10 convierte cada décima en un entero: las cifras suben un lugar.
// décima es una moneda de 0,1; diez monedas forman un entero. Por 10, cada
// moneda sube un piso y la coma se corre.
const coins = (count, label) => ({ icon: "🪙", count, cols: Math.min(count, 5), label });

export default {
  id: "decimales-mult",
  title: "Multiplicar y dividir decimales",
  grade: "6° Básico",
  beats: [
    {
      say: "Multiplicar un decimal significa repetir partes de un entero varias veces, y dividirlo consiste en repartir esas partes en grupos iguales. Piensa en las décimas como monedas de diez centavos: cero coma tres son tres monedas, y cero coma tres por cinco son cinco grupos de tres monedas, quince monedas.",
      visual: { type: "tokens", size: 46, groups: [coins(3, "0,3"), coins(3, "0,3"), coins(3, "0,3"), coins(3, "0,3"), coins(3, "0,3")] },
      eq: "0,3 · 5 = 15 décimas",
    },
    {
      say: "Diez monedas de diez centavos forman un peso entero. Con quince monedas armas un entero y te sobran cinco décimas: uno coma cinco.",
      visual: { type: "bar", total: "1 entero = 10 décimas", parts: 10, filled: 10, partLabel: "0,1", caption: "15 décimas = 1 entero y 5 décimas" },
      eq: "0,3 · 5 = {{1,5}}",
    },
    {
      say: "Por eso funciona el truco: multiplica sin la coma, tres por cinco, quince. Como cero coma tres tenía un decimal, el resultado también: uno coma cinco.",
      visual: { type: "lines", lines: ["3 · 5 = 15", "1 decimal → {{1,5}}"] },
    },
    {
      say: "Por diez, cada décima se vuelve un entero: diez monedas de diez centavos forman un peso. Las cifras suben un lugar: las décimas pasan a unidades y las unidades, a decenas. Tres coma siete por diez es treinta y siete: la coma se corrió un lugar a la derecha. Ojo con la trampa: nunca agregues un cero al final dejando tres coma setenta, porque eso no cambia el valor.",
      visual: { type: "table", headers: ["", "D", "U", ",", "d"], rows: [["3,7", "", "3", ",", "7"], ["· 10", "3", "7", ",", ""]] },
      eq: "3,7 · 10 = {{37}}",
    },
    {
      say: "Para dividir, reparte. Seis coma tres entre tres: seis enteros dan dos para cada uno, y tres monedas de diez centavos dan una para cada uno. Dos coma uno.",
      visual: {
        type: "tokens",
        size: 50,
        groups: [
          { icon: "🟦", count: 2, label: "2 enteros", cols: 2 },
          { op: "+" },
          coins(1, "1 décima"),
        ],
      },
      eq: "6,3 ÷ 3 = {{2,1}}",
    },
    {
      say: "Recuerda: décimas que se vuelven enteros. Multiplica como si no hubiera coma y pon tantos decimales como tenías. Por diez, cada décima se vuelve un entero y las cifras suben un lugar. Para dividir, reparte enteros y décimas.",
      visual: {
        type: "list",
        title: "Décimas que se Vuelven Enteros",
        items: ["🪙 Una décima = una moneda de 0,1.", "🔟 10 décimas = 1 entero.", "⬆️ · 10: cada décima se vuelve un entero; las cifras suben un lugar.", "➗ Para dividir, reparte enteros y décimas.", "⚠️ Al multiplicar un decimal por 10, corre la coma: nunca agregues un cero al final."],
      },
    },
  ],
};
