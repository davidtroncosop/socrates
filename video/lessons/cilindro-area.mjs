// Metáfora: La Etiqueta de la Lata — despega la etiqueta de la lata: rectángulo 2πr · h más dos tapas πr².
export default {
  id: "cilindro-area",
  title: "Área de la superficie del cilindro",
  grade: "8° Básico",
  beats: [
    {
      say: "Para saber cuánto metal o papel cubre una lata cilíndrica, desármala en tu mente: tiene dos tapas circulares idénticas arriba y abajo, y una etiqueta que envuelve el costado.",
      visual: {
        type: "shape",
        kind: "rect",
        w: 18.84,
        h: 7,
        labelW: "ancho = 2πr",
        labelH: "alto = h",
        caption: "Al despegar la etiqueta queda un rectángulo",
      },
      eq: "Área lateral = 2 · π · r · h",
    },
    {
      say: "Al despegar esa etiqueta y estirarla sobre la mesa, aparece un rectángulo perfecto. Su alto es la altura h de la lata, y su ancho es exactamente la vuelta completa de la tapa: el perímetro del círculo, dos pi por radio.",
      visual: {
        type: "lines",
        lines: [
          "Lata con radio r = 3 cm y altura h = 7 cm (π = 3,14)",
          "Área lateral = 2 · 3,14 · 3 · 7 = {{131,88 cm²}}",
        ],
      },
      eq: "Lateral = 2 · 3,14 · 3 · 7 = {{131,88 cm²}}",
    },
    {
      say: "Ahora sumamos las dos tapas circulares. Cada tapa mide pi por radio al cuadrado: tres coma catorce por nueve es veintiocho coma veintiséis. Como hay dos tapas, multiplicamos por dos y obtenemos cincuenta y seis coma cincuenta y dos centímetros cuadrados.",
      visual: {
        type: "table",
        width: 1120,
        headers: ["Parte de la lata", "Fórmula", "Con r = 3, h = 7"],
        rows: [
          ["Etiqueta lateral", "2 · π · r · h", "131,88 cm²"],
          ["Dos tapas circulares", "2 · π · r²", "56,52 cm²"],
          ["Área total", "2πrh + 2πr²", "{{188,4 cm²}}"],
        ],
      },
      eq: "Total = 131,88 + 56,52 = {{188,4 cm²}}",
    },
    {
      say: "Ojo con dos trampas clásicas: primero, no olvides el dos en el área lateral ni cuentes una sola tapa cuando la lata es cerrada. Segundo, si el problema habla de un vaso abierto arriba, ahí sí se suma solo una tapa, la del fondo.",
      visual: {
        type: "cards",
        items: [
          { icon: "🥫", title: "Lata cerrada", text: "Lateral + 2 tapas = 2πrh + 2πr²" },
          { icon: "🥛", title: "Vaso sin tapa", text: "Lateral + 1 base = 2πrh + πr²" },
        ],
      },
      eq: "Fíjate si tiene 2 tapas, 1 base o solo etiqueta",
    },
    {
      say: "Recuerda la etiqueta de la lata: desenrollar el costado da un rectángulo de dos pi r por h, y al área total le sumas las dos tapas circulares de pi r cuadrado.",
      visual: {
        type: "list",
        title: "La Etiqueta de la Lata",
        items: [
          "🏷️ Área lateral (etiqueta): 2 · π · r · h.",
          "⭕ Dos tapas circulares: 2 · π · r².",
          "➕ Área total cerrada: 2 · π · r · h + 2 · π · r².",
          "🥛 Sin tapa superior: suma solo 1 base (π · r²).",
        ],
      },
      eq: "",
    },
  ],
};
