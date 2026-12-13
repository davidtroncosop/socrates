// Metáfora: «5 goles no dicen nada sin saber cuántos partidos jugaste» — la
// frecuencia absoluta cuenta; la relativa compara con el total.
const bars = (highlight) => ({ type: "bars", ymax: 12, ystep: 4, highlight, bars: [{ label: "a pie", values: [4] }, { label: "auto", values: [5] }, { label: "bus", values: [11] }] });

export default {
  id: "frecuencias",
  title: "Tablas de frecuencia",
  grade: "7° Básico",
  beats: [
    {
      say: "Le preguntamos a un curso de veinte estudiantes cómo llegan al colegio: cuatro a pie, cinco en auto y once en bus. Usa este truco para compararlo con otro curso más grande: imagina un curso espejo de exactamente cien estudiantes.",
      visual: bars(),
    },
    {
      say: "Esos conteos directos son las frecuencias absolutas: dicen exactamente cuántos estudiantes eligieron cada opción, y sumadas siempre dan el total, veinte.",
      visual: { type: "lines", lines: ["a pie: 4", "auto: 5", "bus: 11", "Total: {{20}}"] },
    },
    {
      say: "Pero contar no basta para comparar. Dos goleadoras hicieron cinco goles: una en diez partidos y la otra en cincuenta. Cinco de diez es la mitad de los partidos; cinco de cincuenta, apenas uno de cada diez. Cinco goles no dicen nada sin saber cuántos partidos jugaste.",
      visual: {
        type: "bars",
        ymax: 60,
        ystep: 10,
        bars: [
          { label: "Ana: goles / partidos", values: [5, 5] },
          { label: "Bea: goles / partidos", values: [5, 45] },
        ],
      },
      eq: "5 de 10 = 50 %   vs   5 de 50 = 10 %",
    },
    {
      say: "La frecuencia relativa compara con el total. A pie: cuatro de veinte. Cuatro dividido en veinte es cero coma dos. Ojo con la trampa: nunca dividas al revés el total por la frecuencia ni compares frecuencias absolutas de grupos de distinto tamaño, porque la frecuencia relativa siempre es menor o igual a uno.",
      visual: bars(0),
      eq: "4 ÷ 20 = 0,2",
    },
    {
      say: "Multiplicada por cien da el porcentaje: el veinte por ciento llega a pie.",
      visual: { type: "grid100", filled: 20, label: "20 de cada 100" },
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
        items: ["🔢 Absoluta: cuenta cuántos eligieron cada opción.", "➗ Relativa: veces ÷ total (suma 1).", "💯 Por 100: el porcentaje para comparar grupos.", "⚠️ Divide siempre frecuencia ÷ total (nunca al revés) y no compares absolutas de grupos distintos."],
      },
      eq: "",
    },
  ],
};
