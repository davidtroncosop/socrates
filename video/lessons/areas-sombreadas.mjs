// Metáfora: Recortar Cartulina — el área sombreada es siempre la figura grande completa menos el hueco blanco recortado.
export default {
  id: "areas-sombreadas",
  title: "Áreas de regiones sombreadas",
  grade: "8° Básico",
  beats: [
    {
      say: "Cuando ves una figura rara pintada con un hueco blanco en medio, no necesitas una fórmula nueva. Piensa en recortar cartulina: primero calculas el área de la figura grande completa y luego le restas el área del pedazo blanco que sacaste.",
      visual: {
        type: "bar",
        bars: [
          { label: "Rectángulo grande (12 · 5)", value: 60, max: 64, text: "60 cm²" },
          { label: "Triángulo blanco (6 · 4 ÷ 2)", value: 12, max: 64, text: "12 cm²" },
          { label: "Sombreada (60 − 12)", value: 48, max: 64, text: "48 cm²" },
        ],
      },
      eq: "Área sombreada = Grande − Hueco = {{48}} cm²",
    },
    {
      say: "En un rectángulo de doce por cinco centímetros, el área total es sesenta centímetros cuadrados. Si le recortas un triángulo de base seis y altura cuatro, el triángulo mide seis por cuatro dividido dos, doce centímetros cuadrados. Al restar sesenta menos doce quedan cuarenta y ocho centímetros cuadrados.",
      visual: {
        type: "machine",
        input: "Rectángulo 12 × 5 − Triángulo (b = 6, h = 4)",
        ops: [
          { tag: "figura grande", name: "12 · 5", out: "60 cm²" },
          { tag: "resta hueco", name: "60 − (6 · 4 ÷ 2)", out: "48 cm²" },
        ],
        label: "Nunca olvides dividir por 2 el área del triángulo",
      },
      eq: "60 − 12 = {{48}} cm²",
    },
    {
      say: "Cuando aparecen círculos, la idea es idéntica. En una corona circular —como un anillo— de radio mayor cuatro y radio menor dos, restas el círculo chico al círculo grande: pi por cuatro al cuadrado menos dos al cuadrado, es decir, tres coma catorce por doce, que da treinta y siete coma sesenta y ocho.",
      visual: {
        type: "lines",
        lines: [
          "Corona circular: R = 4 cm  y  r = 2 cm",
          "A = π · (R² − r²) = 3,14 · (16 − 4)",
          "A = 3,14 · 12 = {{37,68}} cm²",
        ],
      },
      eq: "π · (4² − 2²) = {{37,68}} cm²",
    },
    {
      say: "Cuidado con dos trampas frecuentes: en una corona circular nunca restes los radios antes de elevar al cuadrado, porque cuatro menos dos al cuadrado es cuatro, mientras que cuatro al cuadrado menos dos al cuadrado es doce. Y en figuras con círculo, recuerda usar el área pi por radio al cuadrado, no el perímetro.",
      visual: {
        type: "cards",
        items: [
          { icon: "⚠️", title: "Corona circular", text: "Eleva primero: R² − r² (NO (R − r)²)." },
          { icon: "✂️", title: "Cuadrado y círculo", text: "Si el radio es r, el lado del cuadrado es 2r." },
        ],
      },
      eq: "A_anillo = π · (R² − r²)",
    },
    {
      say: "Recuerda recortar cartulina: identifica la figura exterior completa, calcula su área, calcula el área del hueco blanco con su fórmula correcta y resta grande menos hueco para obtener la región sombreada.",
      visual: {
        type: "list",
        title: "Recortar Cartulina",
        items: [
          "🟦 Calcula primero el área de la figura exterior completa.",
          "⬜ Calcula el área del hueco blanco (triángulo, cuadrado o círculo).",
          "➖ Resta siempre: Área sombreada = Grande − Hueco.",
          "⭕ En coronas usa π · (R² − r²), elevando cada radio antes de restar.",
        ],
      },
      eq: "",
    },
  ],
};
