// Metáfora: La Cinta del Tiempo — marca las fechas en una cinta y cuenta los saltos de 7 días entre ellas.
export default {
  id: "base-calendario",
  title: "Calendarios y líneas de tiempo",
  grade: "6° Básico",
  beats: [
    {
      say: "Una línea de tiempo es como el calendario estirado en una cinta donde cada marca es un día o un año. Cada semana es un bloque exacto de siete días, así que cada siete saltos vuelves a caer en el mismo día de la semana.",
      visual: {
        type: "numberline",
        min: 1,
        max: 22,
        every: 7,
        arrows: [
          { from: 3, to: 10, label: "+7 días (1 semana)", color: "#145ce6", row: 0 },
          { from: 10, to: 17, label: "+7 días (2 semanas)", color: "#047857", row: 1 },
        ],
      },
      eq: "1 semana = {{7 días}}",
    },
    {
      say: "Para saber cuánto tiempo transcurrió entre dos fechas del mismo mes o entre dos años, resta la fecha inicial a la fecha final: del tres al diecisiete de abril pasan diecisiete menos tres, catorce días, o sea dos semanas exactas.",
      visual: {
        type: "lines",
        lines: [
          "Del 3 al 17 de abril:  17 − 3 = {{14 días}}",
          "De 2012 a 2025:  2025 − 2012 = {{13 años}}",
        ],
      },
      eq: "Tiempo transcurrido = final − inicial",
    },
    {
      say: "Cuando conviertes semanas y días sueltos a días totales, multiplica las semanas por siete y suma los días extra. Tres semanas y cuatro días son tres por siete veintiuno, más cuatro, veinticinco días. Cuidado con la trampa: una semana vale siete días, nunca cinco ni diez.",
      visual: {
        type: "numberline",
        min: 0,
        max: 28,
        every: 7,
        arrows: [
          { from: 0, to: 21, label: "3 semanas = 3 · 7 = 21", color: "#145ce6", row: 0 },
          { from: 21, to: 25, label: "+4 → 25 días", color: "#047857", row: 1 },
        ],
      },
      eq: "3 · 7 + 4 = {{25 días}}   (⚠️ 1 semana = 7 días)",
    },
    {
      say: "Recuerda la cinta del tiempo: mide el tiempo transcurrido restando inicio al final, recuerda que cada semana vale exactamente siete días y que cada siete saltos se repite el mismo día de la semana.",
      visual: {
        type: "list",
        title: "La Cinta del Tiempo",
        items: [
          "📏 Tiempo transcurrido = fecha final − fecha inicial.",
          "✖️ Semanas a días: multiplica por 7 y suma los días sueltos.",
          "⚠️ Nunca confundas semanas con decenas: 1 semana = 7 días.",
        ],
      },
      eq: "",
    },
  ],
};
