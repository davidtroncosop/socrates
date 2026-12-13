// Metáfora: el papel para envolver un regalo; la caja se despliega en sus 6
// caras, que vienen en pares iguales.
export default {
  id: "area-superficie",
  title: "Área de la superficie de cajas",
  grade: "6° Básico",
  beats: [
    {
      say: "Imagina el truco de la caja de regalo desarmada: para saber cuánto papel necesitas para envolverla, despliégala como un cartón plano en seis caras. El área de la superficie es la suma de las áreas de esas seis caras.",
      visual: { type: "geoproof", kind: "net_views_3d", stage: "net" },
    },
    {
      say: "En un cubo las seis caras son iguales. Si la arista mide cuatro centímetros, cada cara es un cuadrado de cuatro por cuatro: dieciséis centímetros cuadrados.",
      visual: { type: "shape", kind: "rect", base: 4, height: 4, grid: true, labels: { base: "4 cm", height: "4 cm" } },
      eq: "1 cara: 4 · 4 = 16 cm²",
    },
    {
      say: "Seis caras de dieciséis: noventa y seis centímetros cuadrados de papel.",
      visual: { type: "bar", total: "6 caras del cubo", parts: 6, filled: 6, partLabel: "16 cm²", caption: "6 · 16 = 96 cm²" },
      eq: "6 · 16 = {{96 cm²}}",
    },
    {
      say: "Una caja que no es cubo tiene tres pares de caras iguales: adelante y atrás, arriba y abajo, izquierda y derecha. Para una caja de cinco, tres y dos centímetros:",
      visual: {
        type: "table",
        headers: ["Par de caras", "Una cara", "El par"],
        rows: [["adelante y atrás", "5 · 3 = 15", "30"], ["arriba y abajo", "5 · 2 = 10", "20"], ["izquierda y derecha", "3 · 2 = 6", "12"]],
      },
    },
    {
      say: "Suma una cara de cada par: quince más diez más seis, treinta y uno. Como cada cara tiene su pareja, multiplica por dos: sesenta y dos centímetros cuadrados.",
      visual: { type: "lines", lines: ["15 + 10 + 6 = 31", "31 · 2 = {{62 cm²}}"] },
    },
    {
      say: "Ojo con la trampa: nunca confundas superficie con volumen ni multipliques largo por ancho por alto. El volumen cuenta los cubitos de adentro en centímetros cúbicos; el área de la superficie cuenta el papel de afuera en centímetros cuadrados, y recuerda siempre multiplicar por dos cada par de caras.",
      visual: { type: "cards", items: [{ icon: "🎁", title: "Superficie: el papel de afuera", text: "en cm²" }, { icon: "🧊", title: "Volumen: los cubitos de adentro", text: "en cm³" }] },
    },
    {
      say: "Recuerda: despliega la caja en seis caras. En un cubo, una cara por seis. En una caja, suma una cara de cada par y multiplica por dos.",
      visual: {
        type: "list",
        title: "La Caja de Cartón Desarmada",
        items: ["📦 Una caja tiene 6 caras.", "🧊 Cubo: una cara · 6.", "👯 Caja: (una de cada par) · 2.", "⚠️ Trampa: es el papel de afuera (cm²), nunca el volumen (cm³)."],
      },
    },
  ],
};
