// Metáfora: Más Chica, Caben Más — pasar a una unidad más chica multiplica
// porque caben más pasos chicos; pasar a una unidad más grande divide.
export default {
  id: "base-longitud",
  title: "Medidas de longitud",
  grade: "6° Básico",
  beats: [
    {
      say: "La longitud mide la distancia de un extremo a otro usando unidades como kilómetros, metros, centímetros y milímetros. Imagina una huincha de un metro: dentro de esa sola zancada caben exactamente diez tiras de diez centímetros, o sea cien centímetros. Cuando pasas a una unidad más chica, caben muchos más.",
      visual: {
        type: "bar",
        total: "1 metro = 100 cm",
        parts: 10,
        filled: 10,
        partLabel: "10 cm",
        caption: "Unidad más chica → caben más (× 100)",
      },
      eq: "1 m = {{100 cm}}",
    },
    {
      say: "En kilómetros pasa igual: cada kilómetro contiene mil metros. Por eso, cinco kilómetros son cinco por mil, cinco mil metros sobre la recta.",
      visual: {
        type: "numberline",
        min: 0,
        max: 5,
        arrows: [
          { from: 0, to: 1, label: "1 km = 1.000 m", color: "#145ce6", row: 0 },
          { from: 0, to: 5, label: "5 km = 5.000 m", color: "#047857", row: 1 },
        ],
      },
      eq: "5 km = 5 · 1.000 = {{5.000 m}}",
    },
    {
      say: "Compara dos metros en barras: en metros el número es dos, pero si lo mides en centímetros caben doscientos; y siete centímetros en milímetros se multiplican por diez y son setenta milímetros.",
      visual: {
        type: "bars3d",
        bars: [
          { label: "2 m → cm", value: 200, display: "200 cm", color: "blue" },
          { label: "7 cm → mm", value: 70, display: "70 mm", color: "amber" },
          { label: "3,4 m → cm", value: 340, display: "340 cm", color: "green" },
        ],
        highlight: 0,
        badgeTitle: "Más chica = ×",
        badge: "m → cm (× 100) · cm → mm (× 10)",
      },
      eq: "2 m = {{200 cm}}  ·  7 cm = {{70 mm}}",
    },
    {
      say: "Al revés, si pasas de una unidad chica a una más grande, caben menos unidades, así que divides. Trescientos cuarenta centímetros dividido en cien da tres coma cuatro metros.",
      visual: {
        type: "bar",
        total: "340 cm = 3,4 m",
        parts: 4,
        filled: 3.4,
        partLabel: "100 cm",
        caption: "Unidad más grande → caben menos (÷ 100)",
      },
      eq: "340 cm = 340 ÷ 100 = {{3,4 m}}",
    },
    {
      say: "Guarda las tres escalas clave en esta tabla: kilómetros a metros por mil, metros a centímetros por cien y centímetros a milímetros por diez; y en sentido contrario, divide.",
      visual: {
        type: "table",
        headers: ["De", "A", "Operación"],
        rows: [
          ["km", "m", "· 1.000"],
          ["m", "cm", "· 100"],
          ["cm", "mm", "· 10"],
          ["cm", "m", "÷ 100"],
        ],
        highlight: 1,
      },
      eq: "",
    },
    {
      say: "Recuerda la regla de oro de la longitud: a unidad más chica caben más y multiplicas; a unidad más grande caben menos y divides.",
      visual: {
        type: "list",
        title: "La Escalera de Medidas",
        items: [
          "📏 1 km = 1.000 m · 1 m = 100 cm · 1 cm = 10 mm.",
          "✖️ De unidad grande a chica: multiplica (el número crece).",
          "➗ De unidad chica a grande: divide (el número se achica).",
          "💡 Pregúntate siempre si el resultado tiene sentido físico.",
        ],
      },
    },
  ],
};
