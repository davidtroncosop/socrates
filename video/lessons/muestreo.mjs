// Metáfora: probar una cucharada para saber cómo está la sopa.
export default {
  id: "muestreo",
  title: "Muestras",
  grade: "7° Básico",
  beats: [
    {
      say: "Para saber si la sopa está salada no te tomas toda la olla: pruebas una cucharada. Eso es una muestra.",
      visual: { type: "cards", items: [{ icon: "🥣", title: "Una cucharada", text: "una parte que representa al todo" }] },
    },
    {
      say: "En un colegio de setecientos estudiantes, preguntamos a cuarenta si practican natación. Ocho dicen que sí.",
      visual: { type: "tokens", size: 46, groups: [{ icon: "🏊", count: 8, cols: 4, label: "8 sí" }, { icon: "🧍", count: 32, cols: 8, label: "32 no" }] },
      eq: "8 de 40",
    },
    {
      say: "Ocho de cuarenta es uno de cada cinco: si ordenas la muestra en grupos de cinco, en cada grupo hay un nadador. O sea, el veinte por ciento.",
      visual: { type: "bar", total: "Muestra de 40", parts: 5, filled: 1, partLabel: "8", caption: "1 de cada 5 = 20 %" },
      eq: "8 ÷ 40 = 1/5 = {{20 %}}",
    },
    {
      say: "Si la cucharada representa bien la olla, uno de cada cinco de los setecientos practica natación: unos ciento cuarenta.",
      visual: { type: "bar", total: "Colegio de 700", parts: 5, filled: 1, partLabel: "140", caption: "Se estiman 140 nadadores" },
      eq: "700 · 0,2 = {{140}}",
    },
    {
      say: "Una buena muestra se elige al azar, de distintos cursos. Si solo preguntas en el taller de natación, la cucharada sale de un solo rincón de la olla y el resultado engaña.",
      visual: { type: "cards", items: [{ icon: "🎲", title: "Al azar", text: "de todos los cursos" }, { icon: "⚠️", title: "Muestra sesgada", text: "solo un grupo: engaña" }] },
    },
    {
      say: "Recuerda: la muestra es una cucharada del grupo. Calcula qué parte cumple en la muestra y úsala para estimar en el grupo completo.",
      visual: {
        type: "list",
        title: "La Cucharada de Sopa",
        items: ["🥣 La muestra es una cucharada del todo.", "➗ Parte en la muestra: casos ÷ tamaño.", "✖️ Estimación: esa parte · el grupo completo.", "🎲 Elige la muestra al azar."],
      },
    },
  ],
};
