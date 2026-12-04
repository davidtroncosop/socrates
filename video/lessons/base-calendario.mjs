// Metáfora: La Cinta del Tiempo — marca las fechas en una cinta y cuenta los saltos entre ellas.
export default {
  id: "base-calendario",
  title: "Calendarios y líneas de tiempo",
  grade: "6° Básico",
  beats: [
    {
      say: "Imagina el calendario estirado como una larga cinta del tiempo. Cada semana es un bloque exacto de siete días, así que cada siete saltos vuelves a caer en el mismo día de la semana.",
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
      say: "Para saber cuántos días pasan entre dos fechas del mismo mes, resta la fecha inicial a la fecha final: del tres al diecisiete de abril pasan diecisiete menos tres, catorce días, dos semanas justas.",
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
      say: "Cuando conviertes semanas y días sueltos a días totales, multiplica las semanas por siete y luego suma los días extras. Tres semanas y cuatro días son veintiuno más cuatro: veinticinco días.",
      visual: {
        type: "lines",
        lines: [
          "3 semanas y 4 días:",
          "3 · 7 = [[21]] días",
          "21 + 4 = {{25 días}}",
        ],
      },
      eq: "3 · 7 + 4 = {{25 días}}",
    },
    {
      say: "Recuerda la cinta del tiempo: cuenta siempre los saltos restando inicio al final, y recuerda que cada semana vale exactamente siete días.",
      visual: {
        type: "list",
        title: "La Cinta del Tiempo",
        items: [
          "📏 Días o años transcurridos = fecha final − fecha inicial.",
          "✖️ Semanas a días: multiplica por 7 (y suma los días sueltos).",
          "🔁 Cada 7 días se repite el mismo día de la semana.",
        ],
      },
      eq: "",
    },
  ],
};
