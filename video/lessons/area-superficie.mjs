// Metáfora: La Caja de Cartón Desarmada — ábrela con tijera: el área total suma las 6 caras, no el volumen.
export default {
  id: "area-superficie",
  title: "Área de la superficie de cajas",
  grade: "6° Básico",
  beats: [
    {
      say: "Imagina tomar una caja de cartón y abrirla entera con una tijera hasta dejarla plana sobre la mesa. Todo ese cartón desplegado es el área de la superficie.",
      visual: { type: "cards", items: [{ icon: "🎁", title: "La Caja de Cartón Desarmada", text: "Ábrela con tijera: suma las 6 caras" }] },
    },
    {
      say: "Si desarmas un cubo, aparecen seis cuadrados idénticos. Con arista de tres centímetros, cada cara mide tres por tres: nueve centímetros cuadrados.",
      visual: { type: "shape", kind: "rect", base: 3, height: 3, grid: true, labels: { base: "3 cm", height: "3 cm" } },
      eq: "1 cara: 3 · 3 = 9 cm²",
    },
    {
      say: "Como el cubo desarmado tiene seis caras iguales, seis por nueve da cincuenta y cuatro centímetros cuadrados de cartón.",
      eq: "6 · 9 = 54 cm²",
    },
    {
      say: "Al abrir una caja rectangular aparecen tres pares de caras iguales: adelante y atrás, arriba y abajo, izquierda y derecha.",
      visual: { type: "lines", lines: ["Caja de 4, 3 y 2 cm", "4 · 3 = 12  (×2)", "4 · 2 = 8  (×2)", "3 · 2 = 6  (×2)"] },
      eq: "",
    },
    {
      say: "Suma una cara de cada par: doce más ocho más seis da veintiséis. Y como cada cara tiene su gemela enfrente, multiplica por dos: cincuenta y dos centímetros cuadrados.",
      visual: { type: "lines", lines: ["12 + 8 + 6 = 26", "26 · [[2]] = {{52}} cm²"] },
    },
    {
      say: "Ojo con no confundirlo con el volumen: el volumen mide el espacio que cabe adentro, mientras el área de la superficie suma las seis caras de cartón por fuera.",
      visual: { type: "cards", items: [{ icon: "⚠️", title: "No es el volumen", text: "Volumen: lo de adentro. Superficie: el cartón de afuera" }] },
    },
    {
      say: "Recuerda la caja de cartón desarmada: ábrela con tijera y suma sus seis caras en tres pares iguales, nunca la confundas con el volumen de adentro.",
      visual: {
        type: "list",
        title: "La Caja de Cartón Desarmada",
        items: ["✂️ Ábrela plana: suma las 6 caras, no el volumen.", "📦 Caja: suma 3 caras distintas y multiplica por 2.", "🧊 Cubo: una cara · 6."],
      },
    },
  ],
};
