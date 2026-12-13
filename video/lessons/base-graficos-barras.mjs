// Metáfora: La Clave del Pictograma — lee la clave primero: si cada ícono vale 5, tres íconos son 15, no 3.
export default {
  id: "base-graficos-barras",
  title: "Pictogramas y gráficos de barras",
  grade: "6° Básico",
  beats: [
    {
      say: "Un pictograma es un gráfico que representa cantidades usando dibujos repetidos donde cada dibujo tiene un valor fijo. Imagina la clave como un mapa del tesoro que traduce cada figura: nunca cuentes los dibujos a la rápida, busca primero la clave. Si cada ícono vale cuatro bicicletas y hay seis íconos, son seis por cuatro, veinticuatro bicicletas.",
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
      say: "Un gráfico de barras es un diagrama donde la altura de cada columna indica la cantidad de cada categoría, como torres de bloques frente a una regla vertical. Si el lunes marcó cincuenta, el martes treinta y el miércoles veinte, la diferencia entre lunes y martes es veinte; y el total de los tres días es cincuenta más treinta más veinte: cien.",
      visual: {
        type: "bars3d",
        ymax: 60,
        bars: [
          { label: "Lunes", value: 50, color: "blue" },
          { label: "Martes", value: 30, color: "amber" },
          { label: "Miércoles", value: 20, color: "green" },
        ],
        badgeTitle: "Total 3 días",
        badge: "50 + 30 + 20 = 100",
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
