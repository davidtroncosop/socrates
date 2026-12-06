// Metáfora: El Cruce de Calles — cada casilla cuenta quienes cumplen a la vez su fila y su columna.
export default {
  id: "doble-entrada",
  title: "Tablas de doble entrada",
  grade: "1° Medio",
  beats: [
    {
      say: "Imagina una tabla de doble entrada como un cruce de calles: cada dato vive justo en la esquina donde se cruzan su fila y su columna. Aquí cruzamos tu curso con tu deporte favorito.",
      visual: { type: "table", headers: ["", "Fútbol", "Básquetbol", "Total"], rows: [["1°A", "8", "7", "?"], ["1°B", "10", "10", "?"], ["Total", "?", "?", "?"]] },
    },
    {
      say: "En la esquina donde se cruzan primero A y fútbol hay ocho: cada casilla cuenta a quienes cumplen a la vez su fila y su columna.",
      visual: { type: "table", headers: ["", "Fútbol", "Básquetbol", "Total"], rows: [["1°A", "[[8]]", "7", "?"], ["1°B", "10", "10", "?"], ["Total", "?", "?", "?"]] },
    },
    {
      say: "El total de una fila suma a lo largo de la calle horizontal: ocho más siete, quince estudiantes en el primero A.",
      visual: { type: "table", headers: ["", "Fútbol", "Básquetbol", "Total"], rows: [["1°A", "8", "7", "{{15}}"], ["1°B", "10", "10", "{{20}}"], ["Total", "?", "?", "?"]] },
    },
    {
      say: "El total de una columna suma hacia abajo: ocho más diez, dieciocho prefieren fútbol, de treinta y cinco estudiantes en total.",
      visual: { type: "table", headers: ["", "Fútbol", "Básquetbol", "Total"], rows: [["1°A", "8", "7", "15"], ["1°B", "10", "10", "20"], ["Total", "{{18}}", "{{17}}", "{{35}}"]] },
    },
    {
      say: "Ojo al comparar cursos de distinto tamaño: no mires solo el número crudo, usa porcentajes. En el primero B, diez de veinte prefieren fútbol: el cincuenta por ciento.",
      visual: { type: "lines", lines: ["1°B: 10 de 20", "10 ÷ 20 = {{50 %}}"] },
    },
    {
      say: "Recuerda el cruce de calles: cada casilla cuenta a quienes cumplen a la vez su fila y su columna; las filas suman hacia el lado, las columnas hacia abajo, y para comparar grupos distintos usa porcentajes.",
      visual: {
        type: "list",
        title: "El Cruce de Calles",
        items: ["🗺️ Cada casilla cumple a la vez su fila y su columna.", "➡️ Fila: suma hacia el lado.", "⬇️ Columna: suma hacia abajo.", "💯 Para comparar grupos distintos, usa porcentajes."],
      },
    },
  ],
};
