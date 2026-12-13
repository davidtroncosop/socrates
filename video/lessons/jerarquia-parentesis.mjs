// Metáfora: Cajas Cerradas y Muñecas Rusas — abre primero la caja más chica de adentro; después las de afuera.
// sellada que se abre primero; con corchetes se abre desde adentro hacia afuera.
export default {
  id: "jerarquia-parentesis",
  title: "Los paréntesis mandan",
  grade: "6° Básico",
  beats: [
    {
      say: "Sin paréntesis, la multiplicación va primero: en dos más cinco por tres hay dos cubos sueltos y una caja de cinco por tres, quince. Dos más quince da diecisiete.",
      visual: {
        type: "blocks3d",
        mode: "grid",
        cols: 5,
        rows: 3,
        layers: 1,
        color: "blue",
        caption: "Primero 5 × 3 = 15  →  luego + 2 = 17",
      },
      eq: "2 + 5 · 3 = 2 + 15 = {{17}}",
    },
    {
      say: "Un paréntesis es una caja cerrada: lo que está adentro se resuelve antes que todo lo de afuera. En dos más cinco, entre paréntesis, por tres, primero juntas el dos y el cinco en una fila de siete, y esa fila se repite tres veces: veintiuno.",
      visual: {
        type: "blocks3d",
        mode: "grid",
        cols: 7,
        rows: 3,
        layers: 1,
        highlightCount: 7,
        color: "green",
        caption: "Caja (2 + 5) = 7 repetida 3 veces = 21",
      },
      eq: "(2 + 5) · 3 = 7 · 3 = {{21}}",
    },
    {
      say: "Ojo con la trampa: nunca ignores los paréntesis ni resuelvas todo de corrido. En PAPOMUDAS los paréntesis mandan primeros: poner una caja alrededor de dos más cinco obliga a sumar antes de multiplicar, cambiando el resultado de diecisiete a veintiuno.",
      visual: {
        type: "machine",
        input: "2 y 5",
        ops: [
          { tag: "1º caja ( )", name: "2 + 5", out: "7" },
          { tag: "2º afuera", name: "· 3", out: "21" },
        ],
        label: "Primero se abre la caja del paréntesis",
      },
      eq: "17 ≠ 21",
    },
    {
      say: "En la división manda igual: cuarenta y dos dividido en, abre paréntesis, cuatro más tres. Primero abres la caja: cuatro más tres es siete. Luego cuarenta y dos dividido en siete da seis.",
      visual: {
        type: "machine",
        input: "4 y 3",
        ops: [
          { tag: "1º caja ( )", name: "4 + 3", out: "7" },
          { tag: "2º divide", name: "42 ÷ 7", out: "6" },
        ],
        label: "42 ÷ (4 + 3) = 42 ÷ 7 = 6",
      },
      eq: "42 ÷ (4 + 3) = {{6}}",
    },
    {
      say: "Con corchetes hay cajas dentro de cajas, como muñecas rusas: siempre abres primero la más chica de adentro. En tres por, corchete, cuatro más, paréntesis, nueve menos cinco: primero cuatro, luego cuatro más cuatro es ocho, y al final tres por ocho, veinticuatro.",
      visual: {
        type: "machine",
        input: "9 − 5",
        ops: [
          { tag: "1º ( )", name: "9 − 5", out: "4" },
          { tag: "2º [ ]", name: "4 + 4", out: "8" },
          { tag: "3º afuera", name: "3 · 8", out: "24" },
        ],
        label: "Siempre desde adentro hacia afuera",
      },
      eq: "3 · [4 + (9 − 5)] = {{24}}",
    },
    {
      say: "El orden completo: primero abres las cajas y las potencias; después multiplicas y divides, en el orden en que aparecen; y al final sumas y restas, también de izquierda a derecha.",
      visual: {
        type: "steps",
        title: "El orden de las cajas",
        steps: ["( ) cajas", "x² potencias", "× ÷ de izq. a der.", "+ − de izq. a der."],
      },
      eq: "",
    },
    {
      say: "Recuerda las cajas cerradas y las muñecas rusas: abre primero la caja más chica de adentro, después las de afuera, y luego sigue con multiplicar y dividir, y al final sumar y restar.",
      visual: {
        type: "list",
        title: "Cajas Cerradas y Muñecas Rusas",
        items: [
          "📦 Lo de adentro del paréntesis se resuelve primero.",
          "🎯 Cajas dentro de cajas: abre siempre de adentro hacia afuera.",
          "✖️ Después multiplica y divide antes de sumar y restar.",
          "🪆 Como muñecas rusas: de la más chica a la más grande.",
          "⚠️ Ojo: en PAPOMUDAS nunca saltes los paréntesis; siempre van primero.",
        ],
      },
      eq: "",
    },
  ],
};
