// Metáfora: El Gorro de Cumpleaños — desenrollado en 3D, el gorro es un sector circular π·r·g más la tapa redonda π·r².
export default {
  id: "cono-area",
  title: "Área de la superficie del cono",
  grade: "1° Medio",
  beats: [
    {
      say: "Imagina un gorro de cumpleaños en forma de cono. Para saber cuánto cartón usa, primero necesitamos el largo inclinado del costado, llamado generatriz.",
      visual: {
        type: "geoproof",
        kind: "cone_unroll",
        stage: "slant",
        rLabel: "r = 5",
        hLabel: "h = 12",
        gLabel: "g = ?",
      },
    },
    {
      say: "Adentro del cono se forma un triángulo rectángulo con el radio y la altura. Con radio cinco y altura doce, Pitágoras da cinco al cuadrado más doce al cuadrado, ciento sesenta y nueve: la generatriz mide trece.",
      visual: {
        type: "geoproof",
        kind: "cone_unroll",
        stage: "slant",
        rLabel: "r = 5",
        hLabel: "h = 12",
        gLabel: "g = 13",
      },
      eq: "g = √(5² + 12²) = √169 = {{13}}",
    },
    {
      say: "Ahora corta el gorro por la generatriz y ábrelo plano: aparece una tajada de pizza gigante de radio ge y borde curvo dos pi erre. Su área lateral es pi por radio por generatriz.",
      visual: {
        type: "geoproof",
        kind: "cone_unroll",
        stage: "unroll",
      },
      eq: "Área lateral = {{π · r · g}}",
    },
    {
      say: "Con radio cinco y generatriz trece, el manto mide tres coma catorce por cinco por trece: doscientos cuatro coma uno centímetros cuadrados. Ojo con la trampa: nunca uses la altura vertical h en vez de la generatriz inclinada g para calcular el manto.",
      visual: {
        type: "lines",
        lines: [
          "Manto lateral: π · r · g",
          "3,14 · 5 · 13 = {{204,1 cm²}}",
        ],
      },
      eq: "A_lateral = 3,14 · 5 · 13 = {{204,1}}",
    },
    {
      say: "Si el cono tiene tapa abajo, suma la base circular: pi por radio al cuadrado. Con radio cinco es setenta y ocho coma cinco. Sumando ambas partes, el área total es doscientos ochenta y dos coma seis.",
      visual: {
        type: "geoproof",
        kind: "cone_unroll",
        stage: "total",
      },
      eq: "A_total = 204,1 + 78,5 = {{282,6 cm²}}",
    },
    {
      say: "Recuerda el gorro de cumpleaños: desenrollado es una tajada de pizza gigante de área pi por radio por generatriz; si te piden área total, súmale la tapa redonda.",
      visual: {
        type: "list",
        title: "El Gorro de Cumpleaños",
        items: [
          "📐 Generatriz con Pitágoras: g = √(r² + h²).",
          "🎩 Manto lateral: π · r · g (usa g, nunca la altura h).",
          "🍕 Área total = manto (π·r·g) + tapa circular (π·r²).",
          "⚠️ Trampa clásica: usa siempre la generatriz g, nunca la altura h.",
        ],
      },
      eq: "",
    },
  ],
};
