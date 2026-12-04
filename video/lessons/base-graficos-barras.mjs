// Metáfora (3D): una votación del curso. Fichas apiladas (pictograma) que se
// convierten en barras; se compara restando y se junta sumando.
const fruits = (values, more = {}) => ({
  type: "bars3d",
  bars: [
    { id: "manzana", label: "🍎 Manzana", value: values[0], color: "red" },
    { id: "platano", label: "🍌 Plátano", value: values[1], color: "amber" },
    { id: "naranja", label: "🍊 Naranja", value: values[2], color: "#fb923c" },
  ],
  ...more,
});

export default {
  id: "base-graficos-barras",
  title: "Pictogramas y gráficos de barras",
  grade: "6° Básico",
  beats: [
    {
      say: "En el curso votamos la fruta favorita. En este pictograma, cada ficha vale cuatro votos.",
      visual: fruits([12, 20, 8], { icons: true, per: 4, max: 24 }),
      eq: "Clave: 1 ficha = 4 votos",
    },
    {
      say: "Manzana tiene tres fichas: tres por cuatro, doce votos.",
      eq: "3 · 4 = {{12}}",
    },
    {
      say: "Plátano tiene cinco fichas, veinte votos. Y naranja, dos fichas: ocho votos.",
      eq: "5 · 4 = 20     2 · 4 = 8",
    },
    {
      say: "En un gráfico de barras, el alto de cada barra muestra la cantidad.",
      visual: fruits([12, 20, 8], { max: 24 }),
      eq: "",
    },
    {
      say: "Para comparar, se resta: plátano tiene veinte y naranja ocho. La diferencia es doce.",
      visual: fruits([12, 20, 8], { max: 24, compare: ["naranja", "platano", "12 más"] }),
      eq: "20 − 8 = {{12}}",
    },
    {
      say: "Para el total, se suma todo: doce, más veinte, más ocho. Cuarenta votos.",
      visual: fruits([12, 20, 8], { max: 24 }),
      eq: "12 + 20 + 8 = {{40}}",
    },
    {
      say: "Ojo con la clave del pictograma: si cada ficha vale cuatro, no cuentes fichas. Multiplica por cuatro.",
      visual: { type: "lines", lines: ["~~5 fichas = 5 votos~~", "5 fichas · 4 = {{20 votos}}"] },
      eq: "",
    },
    {
      say: "Recuerda: en el pictograma, fichas por clave. En las barras, lee el alto. Para comparar resta, y para juntar suma.",
      visual: { type: "list", title: "Gráficos", items: ["🔑 Pictograma: fichas × clave", "📊 Barras: el alto es la cantidad", "➖ Comparar: restar · ➕ Juntar: sumar"] },
    },
    {
      // Cierre: la metáfora v2 y su frase gancho (auditoría v2, Catalogo_Metaforas_190).
      say: "Lee la clave primero: si cada ícono vale cinco, tres íconos son quince, no tres.",
      caption: "Lee la clave primero: si cada ícono vale 5, tres íconos son 15, no 3.",
      visual: { type: "cards", items: [{ icon: "📈", title: "La Clave del Pictograma", text: "Lee la clave primero: si cada ícono vale 5, tres íconos son 15, no 3." }] },
      eq: "",
    },
  ],
};
