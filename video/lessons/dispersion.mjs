// Metáfora: Distancias que No se Cancelan — al cuadrado, las distancias al promedio no se anulan; la raíz devuelve la unidad.
// diferencias, positivos y negativos se anulan; al cuadrado todas cuentan, y la
// raíz devuelve la medida a su unidad.
const DATA = [2, 6, 8, 12];

export default {
  id: "dispersion",
  title: "Medidas de dispersión",
  grade: "3° Medio",
  beats: [
    {
      say: "Imagina dos cursos con exactamente el mismo promedio: cinco coma cinco. ¿Significa que les fue igual? No necesariamente: el promedio solo no cuenta toda la historia.",
      visual: { type: "bars", ymax: 8, ystep: 2, series: ["Curso A", "Curso B"], bars: [{ label: "Ana", values: [5, 2] }, { label: "Beto", values: [6, 7] }, { label: "Cata", values: [5, 6] }, { label: "Dani", values: [6, 7] }] },
    },
    {
      say: "En el curso A todas las notas están apretadas cerca del centro. En el curso B hay notas muy bajas y muy altas. La dispersión mide qué tan parejos o repartidos están los datos.",
      visual: { type: "cards", items: [{ icon: "🎯", title: "Curso A: parejo", text: "Notas cerca del promedio" }, { icon: "💥", title: "Curso B: disperso", text: "Notas lejos del promedio" }] },
    },
    {
      say: "La medida más simple es el rango: el mayor menos el menor. En dos, once, seis y catorce, el rango es catorce menos dos, doce.",
      visual: { type: "numberline", min: 0, max: 16, ticks: [2, 6, 11, 14], arrows: [{ from: 2, to: 14, label: "rango = 12", color: "#145ce6", row: 0 }] },
      eq: "14 − 2 = {{12}}",
    },
    {
      say: "Para medir mejor, mira cuánto se aleja cada dato del promedio. Con dos, seis, ocho y doce, el promedio es siete. Las distancias son menos cinco, menos uno, más uno y más cinco. Pero si las sumas, dan cero: los de un lado cancelan a los del otro.",
      visual: {
        type: "numberline",
        min: 0,
        max: 14,
        ticks: DATA,
        marker: 7,
        markerLabel: "promedio",
        arrows: [
          { from: 7, to: 2, label: "−5", color: "#dc2626", row: 0 },
          { from: 7, to: 6, label: "−1", color: "#dc2626", row: 1 },
          { from: 7, to: 8, label: "+1", color: "#047857", row: 1 },
          { from: 7, to: 12, label: "+5", color: "#047857", row: 0 },
        ],
      },
      eq: "−5 − 1 + 1 + 5 = 0",
    },
    {
      say: "Para que no se cancelen, elévalas al cuadrado: todas quedan positivas, y las lejanas pesan más. Su promedio es la varianza: cincuenta y dos dividido en cuatro, trece.",
      visual: { type: "table", headers: ["Dato", "Distancia", "Al cuadrado"], rows: [["2", "−5", "25"], ["6", "−1", "1"], ["8", "+1", "1"], ["12", "+5", "25"]] },
      eq: "Varianza = 52 ÷ 4 = {{13}}",
    },
    {
      say: "Pero la varianza quedó en unidades al cuadrado. Sacar la raíz devuelve la medida a la unidad original: la desviación estándar es raíz de trece, cerca de tres coma seis. Ojo con la trampa: nunca entregues la varianza como si fuera la desviación estándar, porque sin sacar la raíz todavía está al cuadrado.",
      visual: { type: "lines", lines: ["σ = √13", "≈ {{3,6}}"] },
    },
    {
      say: "Menos desviación significa datos más parejos. Si el curso A tiene desviación cero coma ocho y el B, dos coma cinco, el A es más parejo.",
      visual: { type: "bars", ymax: 3, ystep: 1, bars: [{ label: "Curso A", values: [0.8] }, { label: "Curso B", values: [2.5] }], highlight: 0 },
    },
    {
      say: "Recuerda: las distancias al promedio se cancelan si solo las sumas; al cuadrado cuentan todas, su promedio es la varianza y la raíz las devuelve a su unidad.",
      visual: {
        type: "list",
        title: "Distancias que No se Cancelan",
        items: ["📏 Rango: mayor − menor.", "⚖️ Las distancias al promedio suman 0.", "🟥 Al cuadrado y promediadas: varianza.", "√ Desviación estándar: misma unidad que los datos.", "⚠️ No confundas varianza con desviación estándar: recuerda sacar la raíz."],
      },
    },
  ],
};
