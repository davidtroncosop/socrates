// Metáfora: La Escalera Pareja — cada período subes el mismo monto, calculado siempre sobre el capital inicial.
export default {
  id: "interes-simple",
  title: "Interés simple",
  grade: "4° Medio",
  beats: [
    {
      say: "Imagina subir una escalera pareja donde cada escalón mide exactamente lo mismo. Depositas cien mil pesos al cinco por ciento de interés simple anual: cada año subes el mismo monto, calculado siempre sobre el capital inicial.",
      visual: { type: "cards", items: [{ icon: "🪜", title: "La Escalera Pareja", text: "$100.000 al 5 % anual: siempre sobre lo inicial" }] },
    },
    {
      say: "Paso uno: pasa la tasa a decimal. Cinco por ciento es cero coma cero cinco.",
      visual: { type: "lines", lines: ["Paso 1: 5 % = {{0,05}}"] },
    },
    {
      say: "Paso dos: calcula el alto de un escalón, el interés de un año. Cien mil por cero coma cero cinco: cinco mil pesos.",
      visual: { type: "lines", lines: ["Paso 1: 5 % = 0,05", "Paso 2: 100.000 · 0,05 = {{5.000}} por año"] },
    },
    {
      say: "Paso tres: multiplica ese escalón por la cantidad de años. En tres años, cinco mil por tres da quince mil pesos de interés.",
      visual: { type: "lines", lines: ["Paso 1: 5 % = 0,05", "Paso 2: 100.000 · 0,05 = 5.000 por año", "Paso 3: 5.000 · 3 = {{15.000}}"] },
    },
    {
      say: "Paso cuatro: atención a lo que pregunta el problema. Si pide el total final y no solo el interés, suma el capital inicial: cien mil más quince mil, ciento quince mil.",
      visual: { type: "lines", lines: ["Paso 4: 100.000 + 15.000", "= {{115.000}}"] },
    },
    {
      say: "Mira la escalera pareja en el gráfico: cien, ciento cinco, ciento diez, ciento quince. Cada año sube exactamente cinco mil, siempre sobre los cien mil iniciales.",
      visual: { type: "bars", ymax: 120, ystep: 20, bars: [{ label: "inicio", values: [100] }, { label: "año 1", values: [105] }, { label: "año 2", values: [110] }, { label: "año 3", values: [115] }] },
      eq: "+5 cada año (miles de $)",
    },
    {
      say: "Recuerda la escalera pareja: en interés simple cada período subes el mismo monto, calculado siempre sobre el capital inicial; multiplica capital por tasa por tiempo, y suma el capital si te piden el total.",
      visual: {
        type: "list",
        title: "La Escalera Pareja",
        items: ["🪜 Cada período subes el mismo escalón sobre el capital inicial.", "✖️ Interés = capital · tasa · tiempo.", "➕ Si piden el total, súmale el capital inicial."],
      },
      eq: "",
    },
  ],
};
