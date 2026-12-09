// Metáfora: El Edificio de Decenas — el tallo es el piso (decena); cada hoja, un departamento (unidad).
// la unidad (un dato); las filas de hojas forman barras 3D sin perder ningún dato.
export default {
  id: "tallo-hojas",
  title: "Diagrama de tallo y hojas",
  grade: "6° Básico",
  beats: [
    {
      say: "Un diagrama de tallo y hojas es un edificio de decenas: el tallo de la izquierda es el piso, la decena, y cada hoja de la derecha es un departamento, la unidad. Así, tallo cinco con hoja cuatro representa el dato cincuenta y cuatro.",
      visual: {
        type: "tokens",
        size: 62,
        groups: [
          { tile: "10", count: 5, label: "tallo 5 = 50", cols: 5 },
          { op: "+" },
          { tile: "1", count: 4, label: "hoja 4", cols: 4 },
        ],
      },
      eq: "5 | 4  →  50 + 4 = {{54}}",
    },
    {
      say: "Mira este diagrama completo: en el tallo cinco están las hojas dos, cuatro y ocho; en el tallo seis están las hojas uno y siete. Representan los datos cincuenta y dos, cincuenta y cuatro, cincuenta y ocho, sesenta y uno y sesenta y siete.",
      visual: {
        type: "table",
        headers: ["Tallo (decena)", "Hojas (unidad)", "Datos reales"],
        rows: [
          ["5", "2  4  8", "52, 54, 58"],
          ["6", "1  7", "61, 67"],
        ],
        highlight: 0,
      },
      eq: "5 | 2 4 8   ·   6 | 1 7",
    },
    {
      say: "Cada fila de hojas funciona como una barra: en el piso del cincuenta hay tres datos y en el del sesenta hay dos. Ves la forma de los datos como en un gráfico de barras, pero sin perder ni un solo número original.",
      visual: {
        type: "bars3d",
        bars: [
          { label: "Tallo 5 (50–59)", value: 3, display: "3 hojas", color: "blue" },
          { label: "Tallo 6 (60–69)", value: 2, display: "2 hojas", color: "amber" },
        ],
        ymax: 4,
        highlight: 0,
        badgeTitle: "Total de datos",
        badge: "3 + 2 = 5 hojas",
      },
      eq: "Más hojas = más datos en esa decena",
    },
    {
      say: "Ojo con el error típico: la hoja sola nunca es el dato. Un siete en la fila del seis es sesenta y siete, jamás siete.",
      visual: {
        type: "cards",
        items: [{ icon: "⚠️", title: "Une tallo y hoja", text: "En la fila 6, la hoja 7 vale 67, nunca 7" }],
      },
      eq: "",
    },
    {
      say: "Como los datos quedan ordenados de menor a mayor, leer extremos es inmediato: el menor es la primera hoja del primer tallo, cincuenta y dos, y el mayor es la última hoja del último tallo, sesenta y siete.",
      visual: {
        type: "numberline",
        min: 50,
        max: 70,
        every: 5,
        arrows: [{ from: 52, to: 67, label: "del menor (52) al mayor (67)", color: "#145ce6", row: 0 }],
        marker: 58,
      },
      eq: "Menor {{52}} · Mediana {{58}} · Mayor {{67}}",
    },
    {
      say: "Y la mediana es la hoja del medio al contar los cinco datos ordenados: cincuenta y dos, cincuenta y cuatro, cincuenta y ocho. El tercer dato es cincuenta y ocho.",
      visual: {
        type: "lines",
        lines: ["52 · 54 · [[58]] · 61 · 67", "3.º de 5 datos  →  Mediana = {{58}}"],
      },
      eq: "",
    },
    {
      say: "Recuerda el edificio de decenas: el tallo es el piso, cada hoja es un departamento con un dato real; contar todas las hojas te da el total, y los pisos ordenados facilitan leer extremos y mediana.",
      visual: {
        type: "list",
        title: "El Edificio de Decenas",
        items: [
          "🪜 Tallo = decenas; hoja = unidad del dato.",
          "🔢 Total de datos = cantidad total de hojas.",
          "📈 Cada fila de hojas funciona como una barra.",
          "🎯 Como ya está ordenado, ves rápido mínimo, máximo y mediana.",
        ],
      },
      eq: "",
    },
  ],
};
