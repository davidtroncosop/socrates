// Metáfora: La Clave del Pictograma — lee la clave primero: si cada ícono vale 5, tres íconos son 15, no 3.
export default {
  id: "base-graficos-barras",
  title: "Pictogramas y gráficos de barras",
  grade: "6° Básico",
  beats: [
    {
      say: "Cuando mires un pictograma, nunca cuentes los dibujos a la rápida: busca primero la clave. Si cada ícono vale cuatro bicicletas y hay seis íconos, son seis por cuatro, veinticuatro bicicletas.",
      visual: {
        type: "tokens",
        groups: [
          { tile: "4", count: 6, label: "6 íconos × 4 cada uno = 24" },
        ],
      },
      eq: "6 íconos × 4 = {{24}}",
    },
    {
      say: "Y al revés: si la clave dice que cada ícono vale tres y el total es dieciocho, divides dieciocho en tres para saber que debes dibujar seis íconos.",
      visual: {
        type: "lines",
        lines: [
          "Total = 18  ·  cada ícono vale 3",
          "Cantidad de íconos = 18 ÷ 3 = {{6 íconos}}",
        ],
      },
      eq: "Íconos = total ÷ valor de cada ícono",
    },
    {
      say: "En un gráfico de barras lees la altura en el eje vertical. Si el lunes marcó cincuenta y el martes marcó treinta, la diferencia es cincuenta menos treinta, veinte; y el total es cincuenta más treinta, ochenta.",
      visual: {
        type: "bars",
        ymax: 60,
        ystep: 15,
        bars: [
          { label: "Lunes", values: [50] },
          { label: "Martes", values: [30] },
          { label: "Miércoles", values: [20] },
        ],
      },
      eq: "Diferencia = 50 − 30 = {{20}}  ·  Total = {{100}}",
    },
    {
      say: "Recuerda la clave del pictograma: multiplica íconos por su valor, divide el total por la clave para hallar cuántos íconos van, y en barras resta para diferencias y suma para totales.",
      visual: {
        type: "list",
        title: "La Clave del Pictograma",
        items: [
          "🔦 Mira siempre la clave antes de contar un pictograma.",
          "✖️ Total = número de íconos × valor de cada ícono.",
          "➕ En barras: diferencia se resta, total se suma.",
        ],
      },
      eq: "",
    },
  ],
};
