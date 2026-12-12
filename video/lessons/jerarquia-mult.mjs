// Metáfora: Paquetes Cerrados Antes de Sumar + PAPOMUDAS — multiplicar y dividir van antes que sumar y restar.
const apples = (n, label, cols) => ({ icon: "🍎", count: n, label, cols });

export default {
  id: "jerarquia-mult",
  title: "Primero multiplicar y dividir",
  grade: "5° Básico",
  beats: [
    {
      say: "La jerarquía de operaciones es el orden fijo que usamos en todo el mundo para que un cálculo tenga una sola respuesta. Por ejemplo, ¿cuánto es tres más cuatro por dos: once o catorce? Solo una respuesta es correcta.",
      visual: { type: "cards", items: [{ icon: "🤔", title: "¿3 + 4 · 2 es 11 o 14?", text: "La jerarquía de operaciones evita respuestas distintas" }] },
    },
    {
      say: "Imagina que tienes tres manzanas sueltas, y además cuatro bolsas cerradas. Cada bolsa trae dos manzanas.",
      visual: { type: "tokens", groups: [apples(3, "3 sueltas"), { op: "+" }, { icon: "🛍️", count: 4, label: "4 bolsas de 2", cols: 2 }] },
      eq: "3 + 4 · 2",
    },
    {
      say: "Cuatro por dos es contar lo que traen las bolsas: ocho manzanas. La multiplicación es un paquete cerrado: primero se abre y se cuenta.",
      visual: { type: "tokens", groups: [apples(3, "3 sueltas"), { op: "+" }, apples(8, "4 · 2 = 8", 2)] },
      eq: "3 + [[4 · 2]]",
    },
    {
      say: "Después juntas todo: tres sueltas, más ocho de las bolsas. Once manzanas. La respuesta es once.",
      visual: { type: "tokens", groups: [apples(3, "3"), { op: "+" }, apples(8, "8", 2), { op: "=" }, apples(11, "11")] },
      eq: "3 + 4 · 2 = 3 + 8 = {{11}}",
    },
    {
      say: "Cuidado con el error más común: sumar tres más cuatro primero para sacar catorce sería como meter las tres manzanas sueltas dentro de bolsas de dos. Eso cambia por completo la situación.",
      visual: { type: "cards", items: [{ icon: "⚠️", title: "¿Por qué NO es 14?", text: "(3 + 4) · 2 serían 7 bolsas de 2: otra cuenta distinta" }] },
      eq: "",
    },
    {
      say: "Para no olvidar jamás el orden en ninguna prueba, guarda la palabra PAPOMUDAS: Paréntesis, Potencias, Multiplicación y División, y al final Adición y Sustracción. En este nivel, abre primero multiplicaciones y divisiones, y deja sumas y restas para el final.",
      visual: {
        type: "steps",
        title: "PAPOMUDAS",
        steps: ["Pa · ( )", "Po · potencias", "MuDi · × y ÷", "AS · + y −"],
      },
      eq: "Primero × y ÷  →  después + y −",
    },
    {
      say: "Con una división pasa lo mismo: veinte menos doce dividido en cuatro. Primero repartimos: doce dividido en cuatro es tres. Después, veinte menos tres: diecisiete.",
      visual: { type: "lines", lines: ["20 − 12 ÷ 4", "= 20 − [[3]]", "= {{17}}"] },
    },
    {
      say: "Si hay dos paquetes, se abren los dos antes de sumar: cinco por tres es quince, y dos por seis es doce. Quince más doce: veintisiete.",
      visual: { type: "lines", lines: ["5 · 3 + 2 · 6", "= [[15]] + [[12]]", "= {{27}}"] },
    },
    {
      say: "Ojo con la trampa del final: cuando solo quedan restas y sumas, siempre se avanza de izquierda a derecha. En dieciocho menos diez más cuatro, dieciocho menos diez da ocho, y ocho más cuatro da doce.",
      visual: { type: "lines", lines: ["18 − 2 · 5 + 4", "= 18 − [[10]] + 4", "= 8 + 4 = {{12}}"] },
    },
    {
      say: "Paso a paso con veinte menos dos por cinco. Paso uno: busca las multiplicaciones y divisiones y resuélvelas. Paso dos: después, sumas y restas de izquierda a derecha.",
      visual: { type: "lines", lines: ["20 − 2 · 5", "Paso 1: 2 · 5 = 10 → 20 − 10", "Paso 2: 20 − 10 = {{10}}"] },
      eq: "",
    },
    {
      say: "Recuerda PAPOMUDAS y los paquetes cerrados: primero multiplicaciones y divisiones, después sumas y restas, y cuando están en el mismo nivel siempre de izquierda a derecha.",
      visual: {
        type: "list",
        title: "Paquetes Cerrados Antes de Sumar",
        items: [
          "🧠 PAPOMUDAS: Pa → Po → MuDi (× ÷) → AS (+ −).",
          "📦 Abre multiplicaciones y divisiones antes de sumar o restar.",
          "➡️ En el mismo nivel, avanza siempre de izquierda a derecha.",
        ],
      },
    },
  ],
};
