// Metáfora: La Bola de Nieve del Banco — cada período el interés se suma al capital y genera nuevo interés.
export default {
  id: "interes-compuesto",
  title: "Interés compuesto",
  grade: "4° Medio",
  beats: [
    {
      say: "Imagina la bola de nieve del banco rodando cuesta abajo: en el interés compuesto, cada período el interés se suma al capital y al período siguiente genera nuevo interés, creciendo cada vez más.",
      visual: { type: "cards", items: [{ icon: "⛄", title: "La Bola de Nieve del Banco", text: "Cada período el interés se suma y genera nuevo interés" }] },
    },
    {
      say: "Paso uno: pasa la tasa a factor. Un diez por ciento de crecimiento es multiplicar por uno coma diez.",
      visual: { type: "lines", lines: ["Paso 1: 10 % → · {{1,10}}"] },
    },
    {
      say: "Paso dos: multiplica por el factor una vez por cada período. Cien mil por uno coma diez da ciento diez mil; y al segundo año, sobre esos ciento diez mil, llega a ciento veintiún mil.",
      visual: { type: "lines", lines: ["Paso 2:", "100.000 · 1,10 = 110.000", "110.000 · 1,10 = {{121.000}}"] },
    },
    {
      say: "Paso tres: para saber solo el interés ganado, resta el capital inicial. Ciento veintiún mil menos cien mil da veintiún mil.",
      visual: { type: "lines", lines: ["Paso 3: 121.000 − 100.000", "= {{21.000}} de interés"] },
    },
    {
      say: "Con interés simple habrías ganado veinte mil. La bola de nieve del compuesto da más porque el segundo año el diez por ciento actúa sobre ciento diez mil, no sobre cien mil.",
      visual: { type: "bars", ymax: 140, ystep: 20, series: ["Simple", "Compuesto"], bars: [{ label: "inicio", values: [100, 100] }, { label: "año 1", values: [110, 110] }, { label: "año 2", values: [120, 121] }, { label: "año 3", values: [130, 133.1] }] },
      eq: "en miles de $",
    },
    {
      say: "Cuidado: con una deuda la bola de nieve rueda en tu contra. Si no pagas, el interés se suma a la deuda y se vuelve cada vez más grande.",
      visual: { type: "cards", items: [{ icon: "⚠️", title: "Las deudas también se componen", text: "$50.000 al 20 %: 60.000 → 72.000" }] },
      eq: "",
    },
    {
      say: "Recuerda la bola de nieve del banco: cada período el interés se suma al capital y genera nuevo interés; multiplica por el factor una vez por período y resta el capital si buscas solo el interés.",
      visual: {
        type: "list",
        title: "La Bola de Nieve del Banco",
        items: ["⛄ Cada período el interés se suma al capital.", "✖️ Multiplica por (1 + tasa) una vez por período.", "➖ Interés ganado = total − capital inicial."],
      },
    },
  ],
};
