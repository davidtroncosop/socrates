// Metáfora: La Pizza Mordida en Recta — perímetro del sector = arco + 2r; segmento = tajada − triángulo.
export default {
  id: "segmentos-circulares",
  title: "Perímetro de sectores y segmentos circulares",
  grade: "1° Medio",
  beats: [
    {
      say: "Imagina una tajada de pizza de noventa grados y radio cuatro centímetros. Si quieres rodear su borde completo, no basta con medir el arco curvo: también debes sumar los dos cortes rectos que llegan al centro.",
      visual: {
        type: "sector",
        angle: 90,
        r: "r = 4 cm",
        arc: true,
        label: "arco + 2r",
      },
      eq: "P_sector = arco + {{2 · r}}",
    },
    {
      say: "Con ángulo noventa grados, el arco es un cuarto de la circunferencia: un cuarto de dos por tres coma catorce por cuatro da seis coma veintiocho. Sumando los dos radios de cuatro, el perímetro es catorce coma veintiocho centímetros. Ojo con la trampa: nunca entregues solo el arco como perímetro del sector, porque sin los dos radios rectos el borde queda abierto.",
      visual: {
        type: "lines",
        lines: [
          "Arco (90° = 1/4):  (2 · 3,14 · 4) ÷ 4 = [[6,28]]",
          "Más 2 radios:  6,28 + 4 + 4 = {{14,28 cm}}",
        ],
      },
      eq: "P_sector = 6,28 + 8 = {{14,28 cm}}",
    },
    {
      say: "Ahora dale una mordida en línea recta a la tajada, uniendo las dos puntas del arco con una cuerda. La zona de orilla que queda entre la cuerda y el arco se llama segmento circular.",
      visual: {
        type: "sector",
        angle: 90,
        r: "r = 4 cm",
        chord: true,
        label: "tajada − triángulo",
      },
      eq: "A_segmento = A_sector − {{A_triángulo}}",
    },
    {
      say: "Para calcular su área con radio cuatro y noventa grados, el sector mide un cuarto de pi por dieciséis, doce coma cincuenta y seis. El triángulo rectángulo mide cuatro por cuatro dividido en dos, ocho. Al restar queda cuatro coma cincuenta y seis.",
      visual: {
        type: "lines",
        lines: [
          "Área sector (1/4):  (3,14 · 4²) ÷ 4 = [[12,56]]",
          "Área triángulo:  (4 · 4) ÷ 2 = [[8]]",
          "Segmento:  12,56 − 8 = {{4,56 cm²}}",
        ],
      },
      eq: "12,56 − 8 = {{4,56 cm²}}",
    },
    {
      say: "Recuerda la pizza mordida en recta: el perímetro del sector siempre suma el arco más dos radios, y el área del segmento es la tajada completa menos el triángulo central.",
      visual: {
        type: "list",
        title: "La Pizza Mordida en Recta",
        items: [
          "🛞 Perímetro del sector = arco + 2r (no olvides los dos radios).",
          "🍕 Área del segmento = área del sector − área del triángulo.",
          "⚠️ Ojo con la trampa: nunca olvides sumar los dos radios al arco (en un semicírculo: π·r + 2r).",
        ],
      },
      eq: "",
    },
  ],
};
