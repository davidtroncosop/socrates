// Metáfora: La Alcancía hacia la Meta — resta lo que tienes a la meta y divide por tu ahorro semanal.
const piggy = (weeks) => ({ type: "bars", ymax: 30, ystep: 6, bars: Array.from({ length: weeks + 1 }, (_, i) => ({ label: i ? `sem ${i}` : "hoy", values: [6 + 4 * i] })) });

export default {
  id: "problemas-ahorro",
  title: "Problemas: metas de ahorro",
  grade: "6° Básico",
  beats: [
    {
      say: "Imagina tu alcancía hacia la meta: quieres comprarte unas zapatillas de treinta mil pesos, ya tienes seis mil ahorrados y puedes guardar cuatro mil cada semana. ¿Cuántas semanas faltan?",
      visual: { type: "cards", items: [{ icon: "🐷", title: "La Alcancía hacia la Meta", text: "Meta $30.000 · Tienes $6.000 · Ahorras $4.000/sem" }] },
    },
    {
      say: "Primero resta lo que ya tienes a la meta para ver cuánto falta por llenar en la alcancía: treinta mil menos seis mil son veinticuatro mil pesos. Ojo: nunca dividas la meta entera olvidando lo que ya tenías.",
      visual: { type: "lines", lines: ["Paso 1: 30.000 − 6.000 = {{24.000}}"] },
    },
    {
      say: "Ahora divide lo que falta por tu ahorro semanal: veinticuatro mil dividido en cuatro mil da seis semanas exactas.",
      visual: { type: "lines", lines: ["Paso 1: 30.000 − 6.000 = 24.000", "Paso 2: 24.000 ÷ 4.000 = {{6}} semanas"] },
    },
    {
      say: "Así se llena la alcancía semana a semana hasta llegar a los treinta mil pesos de la meta.",
      visual: piggy(6),
      eq: "miles de $",
    },
    {
      say: "Y atención si la división no da exacta: si faltan diez mil y ahorras tres mil por semana, en tres semanas juntas solo nueve mil y te falta. Siempre redondea hacia arriba: necesitas cuatro semanas.",
      visual: { type: "lines", lines: ["10.000 ÷ 3.000 = 3,3…", "3 semanas: 9.000 ✗", "{{4}} semanas: 12.000 ✓"] },
      eq: "",
    },
    {
      say: "Recuerda la alcancía hacia la meta: resta primero lo que ya tienes a la meta, divide lo que falta por tu ahorro semanal, y si no da exacto suma siempre una semana más.",
      visual: {
        type: "list",
        title: "La Alcancía hacia la Meta",
        items: ["🐷 Resta lo que ya tienes a la meta para saber cuánto falta.", "➗ Divide lo que falta por tu ahorro semanal.", "⬆️ Si la división no es exacta, agrega una semana más."],
      },
    },
  ],
};
