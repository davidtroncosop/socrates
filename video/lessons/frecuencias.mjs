// Metáfora: Si el Curso Fuera de 100 — absoluta cuenta cuántos; relativa divide por el total para comparar en porcentajes.
const bars = (highlight) => ({ type: "bars", ymax: 12, ystep: 4, highlight, bars: [{ label: "a pie", values: [4] }, { label: "auto", values: [5] }, { label: "bus", values: [11] }] });

export default {
  id: "frecuencias",
  title: "Tablas de frecuencia",
  grade: "7° Básico",
  beats: [
    {
      say: "Le preguntamos a un curso de veinte estudiantes cómo llegan al colegio: cuatro a pie, cinco en auto y once en bus. ¿Cómo compararías estos resultados con otro curso más grande? Imaginando qué pasaría si el curso fuera de cien.",
      visual: bars(),
    },
    {
      say: "Esos conteos directos son las frecuencias absolutas: dicen exactamente cuántos estudiantes eligieron cada opción, y sumadas siempre dan el total, veinte.",
      visual: { type: "lines", lines: ["a pie: 4", "auto: 5", "bus: 11", "Total: {{20}}"] },
    },
    {
      say: "Para comparar cursos de distinto tamaño usamos la frecuencia relativa, dividiendo siempre por el total, nunca por otra categoría. A pie: cuatro dividido en veinte da cero coma dos.",
      visual: bars(0),
      eq: "4 ÷ 20 = 0,2",
    },
    {
      say: "Y al multiplicar por cien respondemos la pregunta: si el curso fuera de cien estudiantes, veinte llegarían a pie, es decir, el veinte por ciento.",
      eq: "0,2 · 100 = 20 %",
    },
    {
      say: "En bus son once de veinte: cero coma cincuenta y cinco, o sea el cincuenta y cinco por ciento, más de la mitad del curso.",
      visual: bars(2),
      eq: "11 ÷ 20 = 0,55 = 55 %",
    },
    {
      say: "Recuerda la idea de si el curso fuera de cien: la frecuencia absoluta cuenta cuántos hay, y la relativa divide por el total para comparar en porcentajes.",
      visual: {
        type: "list",
        title: "Si el Curso Fuera de 100",
        items: ["🔢 Absoluta: cuenta cuántos eligieron cada opción.", "➗ Relativa: veces ÷ total (suma 1).", "💯 Por 100: el porcentaje para comparar grupos."],
      },
      eq: "",
    },
  ],
};
