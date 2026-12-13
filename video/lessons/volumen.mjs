// Metáfora: el volumen cuenta cubitos, capa por capa: el piso (área de la base)
// se apila tantas veces como la altura.
export default {
  id: "volumen",
  title: "Volumen de prismas y cilindros",
  grade: "8° Básico",
  beats: [
    {
      say: "El volumen cuenta cuántos cubitos caben adentro de una caja.",
      visual: { type: "cards", items: [{ icon: "📦", title: "Volumen", text: "Cuántos cubitos caben adentro" }] },
    },
    {
      say: "Esta caja mide seis por tres en el piso. En el piso caben dieciocho cubitos: es el área de la base.",
      visual: { type: "blocks3d", mode: "grid", cols: 6, rows: 3, layers: 1 },
      eq: "6 · 3 = 18",
    },
    {
      say: "La caja tiene dos de alto, así que se apilan dos capas iguales. Dieciocho más dieciocho: treinta y seis cubitos.",
      visual: { type: "blocks3d", mode: "grid", cols: 6, rows: 3, layers: 2 },
      eq: "18 · 2 = {{36 cm³}}",
    },
    {
      say: "Por eso el volumen es el área de la base por la altura. Sirve para cualquier prisma, sin importar la forma del piso: solo hay que saber cuántos cubitos tiene una capa.",
      visual: { type: "cards", items: [{ icon: "🧱", title: "V = área de la base · altura", text: "una capa · cuántas capas" }] },
    },
    {
      say: "Si el piso es un triángulo de base seis y altura cuatro, una capa tiene seis por cuatro dividido en dos: doce. Si el prisma mide ocho de largo, hay ocho capas: noventa y seis.",
      visual: { type: "shape", kind: "triangle", base: 6, height: 4, labels: { base: "6 cm", height: "4 cm" } },
      eq: "(6 · 4 ÷ 2) · 8 = 12 · 8 = {{96 cm³}}",
    },
    {
      say: "Un cilindro, como un tarro, tiene un círculo de piso. Con radio tres, una capa mide tres coma catorce por nueve: veintiocho coma veintiséis. Con cuatro de alto: ciento trece coma cero cuatro. Ojo con la trampa: nunca uses el diámetro en vez del radio en pi por erre al cuadrado, ni confundas el perímetro del piso con el área de la base.",
      visual: { type: "sector", angle: 360, r: "3 cm", label: "base: 3,14 · 9 = 28,26 cm²" },
      eq: "28,26 · 4 = {{113,04 cm³}}",
    },
    {
      say: "Recuerda: cuenta el piso, que es el área de la base, y multiplícalo por la altura, que son las capas. Las medidas en centímetros dan centímetros cúbicos.",
      visual: {
        type: "list",
        title: "El Edificio por Pisos",
        items: ["🟦 Piso: área de la base.", "📚 Capas: la altura.", "✖️ V = base · altura.", "🥫 Cilindro: base = π · r².", "⚠️ Ojo con la trampa: usa el radio (no el diámetro) en π · r², y nunca uses el perímetro como base."],
      },
    },
  ],
};
