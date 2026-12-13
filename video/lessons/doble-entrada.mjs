// Metáfora: El Cruce de Calles — cada casilla vive en la esquina donde se cruzan
// su fila y su columna; las barras 3D permiten comparar cursos de distinto tamaño.
export default {
  id: "doble-entrada",
  title: "Tablas de doble entrada",
  grade: "1° Medio",
  beats: [
    {
      say: "Una tabla de doble entrada es un cuadro que organiza y cruza dos variables a la vez, funcionando como un cruce de calles: las filas indican el curso y las columnas indican el taller elegido. El número doce vive justo en la esquina del segundo A con música.",
      visual: {
        type: "table",
        headers: ["Curso", "Música", "Arte", "Total"],
        rows: [
          ["2°A", "[[12]]", "8", "?"],
          ["2°B", "9", "16", "?"],
          ["Total", "?", "?", "?"],
        ],
      },
      eq: "Cada casilla cumple dos condiciones",
    },
    {
      say: "Al final de cada calle están los totales. Las filas suman hacia el lado: veinte en el segundo A y veinticinco en el segundo B. Las columnas suman hacia abajo: veintiuno en música y veinticuatro en arte, cuarenta y cinco en total.",
      visual: {
        type: "table",
        headers: ["Curso", "Música", "Arte", "Total"],
        rows: [
          ["2°A", "12", "8", "{{20}}"],
          ["2°B", "9", "16", "{{25}}"],
          ["Total", "{{21}}", "{{24}}", "{{45}}"],
        ],
        highlight: 2,
      },
      eq: "20 + 25 = 21 + 24 = {{45}}",
    },
    {
      say: "En barras agrupadas se aprecia al tiro el contraste: en el segundo A domina música con doce frente a ocho, mientras en el segundo B domina arte con dieciséis frente a nueve.",
      visual: {
        type: "bars3d",
        series: ["Música", "Arte"],
        bars: [
          { label: "2°A (20)", values: [12, 8] },
          { label: "2°B (25)", values: [9, 16] },
        ],
        badgeTitle: "Total encuestados",
        badge: "20 + 25 = 45",
      },
      eq: "",
    },
    {
      say: "Para comparar cursos de distinto tamaño con justicia, divide por el total de su propia fila. En el segundo A, doce de veinte es sesenta por ciento; en el segundo B, nueve de veinticinco es treinta y seis por ciento.",
      visual: {
        type: "bars3d",
        bars: [
          { label: "2°A (12/20)", value: 60, display: "60 %", color: "blue" },
          { label: "2°B (9/25)", value: 36, display: "36 %", color: "amber" },
        ],
        ymax: 100,
        highlight: 0,
        badgeTitle: "% dentro del curso",
        badge: "Divide por su fila",
      },
      eq: "12 ÷ 20 = {{60 %}}   vs   9 ÷ 25 = {{36 %}}",
    },
    {
      say: "Cuidado con qué total usas como denominador: el porcentaje del segundo A divide por veinte, mientras que el porcentaje del colegio completo divide por los cuarenta y cinco totales.",
      visual: {
        type: "cards",
        items: [{ icon: "⚠️", title: "Revisa sobre qué total divides", text: "% del 2°A divide por 20 · % del total general divide por 45" }],
      },
      eq: "",
    },
    {
      say: "Recuerda el cruce de calles: cada casilla une una fila y una columna, los totales marginales se suman al final de cada calle y los porcentajes permiten comparar grupos de distinto tamaño.",
      visual: {
        type: "list",
        title: "El Cruce de Calles",
        items: [
          "🎯 Cada casilla cuenta a quienes cumplen fila y columna a la vez.",
          "➕ Filas suman hacia el lado; columnas suman hacia abajo.",
          "➗ Para comparar cursos distintos, divide por el total de su fila.",
          "📈 El total de filas y el total de columnas siempre coinciden.",
        ],
      },
    },
  ],
};
