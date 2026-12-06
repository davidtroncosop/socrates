// Metáfora: El Rectángulo en Cuatro Piezas — separa ambos números en decenas y unidades y suma los 4 rectángulos.
export default {
  id: "base-mult-dos-cifras",
  title: "Multiplicar por dos cifras",
  grade: "Base",
  beats: [
    {
      say: "Imagina un patio cubierto con veintitrés filas de catorce baldosas. Para contarlas sin enredarte, parte ese rectángulo grande en piezas más fáciles separando decenas y unidades.",
      visual: { type: "lines", lines: ["23 · 14 = ?"] },
    },
    {
      say: "Si separas los dos números, veintitrés es veinte más tres y catorce es diez más cuatro: el patio queda partido en un rectángulo de cuatro piezas. Empecemos separando el catorce en diez y cuatro.",
      visual: { type: "lines", lines: ["Paso 1: 14 = [[10]] + [[4]]"] },
    },
    {
      say: "Primera franja: veintitrés por diez es doscientos treinta, o sea doscientos más treinta. Basta agregar un cero.",
      visual: { type: "lines", lines: ["Paso 1: 14 = 10 + 4", "Paso 2: 23 · 10 = {{230}}"] },
    },
    {
      say: "Segunda franja: veintitrés por cuatro, que junta veinte por cuatro, ochenta, y tres por cuatro, doce: noventa y dos.",
      visual: { type: "lines", lines: ["Paso 1: 14 = 10 + 4", "Paso 2: 23 · 10 = 230", "Paso 3: 23 · 4 = {{92}}"] },
    },
    {
      say: "Al final juntamos todas las piezas del rectángulo: doscientos treinta más noventa y dos da trescientos veintidós.",
      visual: { type: "lines", lines: ["Paso 4: 230 + 92", "= {{322}}"] },
      eq: "23 · 14 = 322",
    },
    {
      say: "Ojo con el error más común: nunca olvides las decenas. Si multiplicas solo por cuatro, dejas fuera la parte más grande del rectángulo.",
      visual: { type: "cards", items: [{ icon: "⚠️", title: "No olvides ninguna pieza", text: "23 · 10 y 23 · 4 (las 4 piezas: 200 + 30 + 80 + 12)" }] },
      eq: "",
    },
    {
      say: "Recuerda el rectángulo en cuatro piezas: separa ambos números en decenas y unidades, calcula cada rectángulo sin olvidar ninguno y suma las cuatro piezas al final.",
      visual: {
        type: "list",
        title: "El Rectángulo en Cuatro Piezas",
        items: ["✂️ Separa decenas y unidades: 23 = 20 + 3 y 14 = 10 + 4.", "🟦 Calcula cada rectángulo sin olvidar las decenas.", "➕ Suma todas las piezas para el total."],
      },
    },
  ],
};
