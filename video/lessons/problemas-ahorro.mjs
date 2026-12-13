// Metáfora: La Escalera de la Alcancía — divide lo que falta por el escalón semanal; un trocito final exige otro escalón.
// cada semana es un escalón. Si queda un trocito de escalón, hace falta un paso más.
const steps = (values) => ({
  type: "bars",
  ymax: 45000,
  ystep: 9000,
  bars: values.map((v, i) => ({ label: i ? `Sem. ${i}` : "Hoy", values: [v] })),
});

export default {
  id: "problemas-ahorro",
  title: "Problemas: metas de ahorro",
  grade: "6° Básico",
  beats: [
    {
      say: "Un problema de meta de ahorro consiste en calcular cuánto tiempo toma juntar el dinero que falta aportando una cuota fija cada período. Por ejemplo, quieres una bicicleta de cuarenta y cinco mil pesos, tienes nueve mil y ahorras seis mil cada semana: ¿cuántas semanas necesitas?",
      visual: { type: "cards", items: [{ icon: "🚲", title: "Meta: $45.000", text: "Tienes $9.000 · ahorras $6.000 por semana" }] },
    },
    {
      say: "Imagina tu alcancía como una escalera. Ya estás en el escalón de los nueve mil; la meta está arriba, en cuarenta y cinco mil. Lo que falta subir es cuarenta y cinco mil menos nueve mil: treinta y seis mil.",
      visual: steps([9000]),
      eq: "45.000 − 9.000 = {{36.000}}",
    },
    {
      say: "Cada semana subes un escalón de seis mil. ¿Cuántos escalones caben en treinta y seis mil? Treinta y seis mil dividido en seis mil: seis semanas.",
      visual: steps([9000, 15000, 21000, 27000, 33000, 39000, 45000]),
      eq: "36.000 ÷ 6.000 = {{6 semanas}}",
    },
    {
      say: "A veces el último escalón queda incompleto. Si te faltan catorce mil y ahorras cuatro mil por semana, catorce mil entre cuatro mil es tres coma cinco.",
      visual: { type: "bar", total: "Faltan $14.000", parts: 4, filled: 3.5, partLabel: "4.000", caption: "3 escalones y medio" },
      eq: "14.000 ÷ 4.000 = 3,5",
    },
    {
      say: "Ojo con la trampa: nunca redondees hacia abajo cuando queda un resto ni olvides restar primero lo que ya tenías. Con tres semanas juntas doce mil y no llegas; para subir ese trocito de escalón necesitas una semana entera más: cuatro semanas.",
      visual: { type: "lines", lines: ["3 semanas: 12.000 ✗", "{{4}} semanas: 16.000 ✓"] },
    },
    {
      say: "Recuerda la escalera de la alcancía: primero calcula cuánto falta subir, después divide por el tamaño de cada escalón, y si queda un trocito, suma un paso más.",
      visual: {
        type: "list",
        title: "La Escalera de la Alcancía",
        items: ["1️⃣ Falta = meta − lo que tengo.", "2️⃣ Semanas = falta ÷ ahorro semanal.", "3️⃣ Si no es exacto, una semana más.", "⚠️ Cuidado: nunca redondees hacia abajo si aún falta dinero."],
      },
    },
  ],
};
