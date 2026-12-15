// Metáfora: El Promedio con Pesos — multiplica cada valor (o marca de clase) por su frecuencia y divide por el total.
export default {
  id: "promedio-tablas",
  title: "Promedio en tablas de frecuencia e intervalos",
  grade: "8° Básico",
  beats: [
    {
      say: "Cuando los datos vienen agrupados en una tabla de frecuencias, cada valor no vale lo mismo: pesa según cuántas veces se repite. Si un grupo tiene dos personas con nota tres y ocho personas con nota seis, el promedio queda mucho más cerca de seis que de tres.",
      visual: {
        type: "bars",
        items: [
          { label: "Nota 3 (f = 2)", value: 2 },
          { label: "Nota 6 (f = 8)", value: 8 },
        ],
        caption: "El 6 tiene cuatro veces más peso que el 3",
      },
      eq: "(3 · 2 + 6 · 8) ÷ (2 + 8) = {{5,4}}",
    },
    {
      say: "Para calcular el promedio desde la tabla multiplicas cada valor por su frecuencia: tres por dos da seis, y seis por ocho da cuarenta y ocho. Sumas todo: cincuenta y cuatro. Y luego divides por el total de datos, que es la suma de frecuencias, diez: cinco coma cuatro.",
      visual: {
        type: "table",
        width: 1120,
        headers: ["Valor (x)", "Frecuencia (f)", "x · f"],
        rows: [
          ["3", "2", "6"],
          ["6", "8", "48"],
          ["Total", "{{10 datos}}", "{{54}}"],
        ],
      },
      eq: "54 ÷ 10 = {{5,4}}",
    },
    {
      say: "¿Y si los datos vienen en intervalos, como de diez a veinte y de veinte a treinta? Como no conocemos cada dato suelto, elegimos al representante justo del medio: la marca de clase. Entre diez y veinte es quince; entre veinte y treinta es veinticinco. Luego aplicas exactamente la misma fórmula con sus frecuencias.",
      visual: {
        type: "lines",
        lines: [
          "[10, 20[ → marca = (10 + 20) ÷ 2 = {{15}}",
          "[20, 30[ → marca = (20 + 30) ÷ 2 = {{25}}",
          "Con f = 4 y f = 6: (15 · 4 + 25 · 6) ÷ 10 = 210 ÷ 10 = {{21}}",
        ],
      },
      eq: "Marca de clase = (inicio + fin) ÷ 2",
    },
    {
      say: "Ojo con la trampa más frecuente: jamás dividas por la cantidad de filas de la tabla ni promedies los valores ignorando sus frecuencias. Siempre se divide por la suma total de frecuencias, que es el número real de datos.",
      visual: {
        type: "cards",
        items: [
          { icon: "🚫", title: "Trampa clásica", text: "NO dividas por 2 filas; divide por Σf (todos los datos)." },
          { icon: "🎯", title: "En intervalos", text: "Primero halla la marca de clase (el punto medio)." },
        ],
      },
      eq: "Promedio = Σ(x · f) ÷ Σf",
    },
    {
      say: "Recuerda el promedio con pesos: multiplica cada valor o marca de clase por su frecuencia, suma esos productos y divide siempre por el total de datos.",
      visual: {
        type: "list",
        title: "El Promedio con Pesos",
        items: [
          "📍 Si hay intervalos, calcula primero la marca de clase: (a + b) ÷ 2.",
          "✖️ Multiplica cada valor o marca por su frecuencia f.",
          "➕ Suma los productos y suma aparte todas las frecuencias.",
          "➗ Divide la suma ponderada por el total de datos (nunca por las filas).",
        ],
      },
      eq: "",
    },
  ],
};
