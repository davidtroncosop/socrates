// Metáfora: La Escalera Pareja — en interés simple cada período subes el mismo escalón sobre el capital inicial.
export default {
  id: "interes-simple",
  title: "Interés simple",
  grade: "4° Medio",
  beats: [
    {
      say: "El interés simple es el interés que se calcula siempre sobre el capital inicial, sin acumularse, igual que subir una escalera pareja donde cada escalón mide exactamente lo mismo. Si depositas cien mil pesos al cinco por ciento anual, cada año ganas el mismo monto fijo.",
      visual: {
        type: "numberline",
        min: 95,
        max: 120,
        every: 5,
        arrows: [
          { from: 100, to: 105, label: "+5 mil", color: "#145ce6", row: 0 },
          { from: 105, to: 110, label: "+5 mil", color: "#145ce6", row: 0 },
          { from: 110, to: 115, label: "+5 mil", color: "#047857", row: 0 },
        ],
      },
      eq: "Interés = Capital · tasa · tiempo",
    },
    {
      say: "Paso uno: pasa el porcentaje a decimal dividiendo por cien. Cinco por ciento es cero coma cero cinco. Cuidado: no pongas cero coma cinco, porque eso sería cincuenta por ciento.",
      visual: { type: "lines", lines: ["Paso 1: 5 % = 5 ÷ 100 = {{0,05}}", "⚠️ Ojo: 0,5 es 50 %, no 5 %"] },
    },
    {
      say: "Paso dos: calcula el alto de un escalón, el interés de un año. Cien mil por cero coma cero cinco da cinco mil pesos al año.",
      visual: { type: "lines", lines: ["Paso 1: 5 % = 0,05", "Paso 2: 100.000 · 0,05 = {{5.000}} por año"] },
    },
    {
      say: "Paso tres: multiplica ese escalón por la cantidad de años. En tres años, cinco mil por tres da quince mil pesos de interés ganado.",
      visual: { type: "lines", lines: ["Paso 2: 5.000 por año", "Paso 3: 5.000 · 3 = {{15.000}} de interés"] },
    },
    {
      say: "Paso cuatro y trampa más común: lee bien si el problema pide solo el interés ganado o el monto total final. El interés solo es quince mil; si piden el total final, suma el capital inicial: cien mil más quince mil, ciento quince mil.",
      visual: { type: "lines", lines: ["Solo interés: {{15.000}}", "Monto total: 100.000 + 15.000 = {{115.000}}"] },
    },
    {
      say: "Mira la escalera pareja en el gráfico: cien, ciento cinco, ciento diez, ciento quince. Cada año sube exactamente cinco mil, siempre sobre los cien mil iniciales.",
      visual: { type: "bars", ymax: 120, ystep: 20, bars: [{ label: "inicio", values: [100] }, { label: "año 1", values: [105] }, { label: "año 2", values: [110] }, { label: "año 3", values: [115] }] },
      eq: "+5 cada año (en miles de $)",
    },
    {
      say: "Recuerda la escalera pareja: en interés simple cada período subes el mismo monto sobre el capital inicial; multiplica capital por tasa en decimal por tiempo, y revisa siempre si te piden solo el interés o el monto total.",
      visual: {
        type: "list",
        title: "La Escalera Pareja",
        items: [
          "🪜 Cada período sube el mismo monto sobre el capital inicial.",
          "✖️ Interés = capital · tasa · tiempo (5 % = 0,05, no 0,5).",
          "⚠️ Lee si piden solo el interés o el total (capital + interés).",
        ],
      },
      eq: "",
    },
  ],
};
