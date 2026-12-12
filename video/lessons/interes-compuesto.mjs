// Metáfora: La Bola de Nieve del Banco — interés sobre interés: cada período se multiplica por (1 + tasa).
const BOLA_NIEVE = [
  { expr: "Inicio (año 0)", val: "$100.000" },
  { expr: "Año 1 (× 1,10)", val: "$110.000" },
  { expr: "Año 2 (× 1,10)", val: "$121.000" },
  { expr: "Año 3 (× 1,10)", val: "$133.100" },
];

export default {
  id: "interes-compuesto",
  title: "Interés compuesto",
  grade: "4° Medio",
  beats: [
    {
      say: "El interés compuesto es interés sobre interés, igual que una bola de nieve rodando cuesta abajo: al final de cada período el interés ganado se pega al capital, y en el período siguiente vuelve a generar nuevo interés.",
      visual: { type: "powerladder", base: "1,10", direction: "up", steps: BOLA_NIEVE, focus: 2, badgeTitle: "Bola de nieve", badge: "C · (1 + r)ⁿ" },
      eq: "Capital final = C · (1 + r)ⁿ",
    },
    {
      say: "Paso uno: transforma el porcentaje en factor multiplicador sumándole uno. Un diez por ciento de crecimiento significa multiplicar por uno coma diez cada período.",
      visual: { type: "lines", lines: ["Paso 1: pasa la tasa a factor (1 + r)", "10 % = 0,10  →  factor = {{1,10}}"] },
    },
    {
      say: "Paso dos: multiplica por ese factor una vez por cada período. Cien mil por uno coma diez da ciento diez mil al primer año; y al segundo año, multiplicando de nuevo por uno coma diez, llega a ciento veintiún mil.",
      visual: { type: "lines", lines: ["Año 1:  100.000 · 1,10 = 110.000", "Año 2:  110.000 · 1,10 = {{121.000}}", "Atajo:  100.000 · (1,10)² = {{121.000}}"] },
    },
    {
      say: "Paso tres: si te preguntan solo el interés ganado y no el monto total, resta el capital inicial. Ciento veintiún mil menos cien mil da veintiún mil pesos de ganancia.",
      visual: { type: "lines", lines: ["Interés ganado = total − capital inicial", "121.000 − 100.000 = {{21.000}}"] },
    },
    {
      say: "Ojo con la trampa más frecuente: diez por ciento compuesto durante dos años jamás es veinte por ciento, es veintiuno por ciento. Con interés simple habrías ganado veinte mil, porque siempre se calcula sobre los cien mil originales; la bola de nieve del compuesto da mil más porque el segundo año actúa sobre ciento diez mil.",
      visual: { type: "bars", ymax: 140, ystep: 20, series: ["Simple", "Compuesto"], bars: [{ label: "inicio", values: [100, 100] }, { label: "año 1", values: [110, 110] }, { label: "año 2", values: [120, 121] }, { label: "año 3", values: [130, 133.1] }] },
      eq: "⚠️ 10 % en 2 años = 21 % (no 20 %)",
    },
    {
      say: "Cuidado también con las deudas: si no pagas a tiempo, la bola de nieve rueda en tu contra. Una deuda de cincuenta mil al veinte por ciento sube a sesenta mil el primer período y a setenta y dos mil el segundo.",
      visual: { type: "cards", items: [{ icon: "⚠️", title: "Las deudas también se componen", text: "$50.000 al 20 %: 60.000 → 72.000 (interés sobre interés)" }] },
      eq: "",
    },
    {
      say: "Recuerda la bola de nieve del banco: el interés compuesto es interés sobre interés; convierte la tasa a uno más erre, multiplícalo una vez por período, no sumes porcentajes como si fuera simple, y resta el capital si buscas solo la ganancia.",
      visual: {
        type: "list",
        title: "La Bola de Nieve del Banco",
        items: [
          "⛄ Interés sobre interés: C · (1 + r)ⁿ.",
          "⚠️ Nunca sumes tasas (10 % por 2 años = 21 %, no 20 %).",
          "➖ Ganancia pura = monto final − capital inicial.",
        ],
      },
    },
  ],
};
