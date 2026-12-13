// Metáfora: La Fotocopia Ampliada — ampliar no deforma: todos los lados se multiplican por la misma escala.
const tri = (k) => [[0, 0], [3 * k, 0], [0, 2 * k]];

export default {
  id: "semejanza",
  title: "Semejanza y escalas",
  grade: "1° Medio",
  beats: [
    {
      say: "Imagina que haces zoom con los dedos o sacas una fotocopia ampliada de un dibujo: la figura crece como una versión gigante, pero jamás se deforma y mantiene exactamente la misma forma y los mismos ángulos. En geometría, esas figuras se llaman semejantes.",
      visual: { type: "plane", max: 7, polygons: [tri(1), tri(2)] },
    },
    {
      say: "Todos los lados se multiplican por el mismo número. Aquí el triángulo grande mide el doble: tres pasa a seis y dos pasa a cuatro.",
      visual: { type: "plane", max: 7, polygons: [tri(1), tri(2)], points: [[3, 0, "3"], [6, 0, "6"], [0, 2, "2"], [0, 4, "4"]] },
      eq: "3 → 6 · 2 → 4: todo · {{2}}",
    },
    {
      say: "Ojo con el error más común: en una fotocopia ampliada se multiplica, nunca se suma. Si a tres le sumaras tres y a dos también le sumaras tres, la figura se deformaría.",
      visual: { type: "cards", items: [{ icon: "⚠️", title: "Se multiplica, no se suma", text: "Todos los lados por la misma escala" }] },
    },
    {
      say: "Los planos de una casa son fotocopias reducidas con una escala. Escala uno es a cien significa que un centímetro del plano equivale a cien centímetros reales, o sea, un metro.",
      visual: { type: "lines", lines: ["Escala 1 : 100", "1 cm del plano = 100 cm = {{1 m}}"] },
    },
    {
      say: "Así, una pieza que mide cuatro centímetros en el plano mide cuatro por cien, cuatrocientos centímetros reales: cuatro metros.",
      visual: { type: "lines", lines: ["4 cm · 100 = 400 cm", "= {{4 m}}"] },
    },
    {
      say: "Recuerda la fotocopia ampliada: ampliar o reducir no deforma; todos los lados se multiplican por exactamente la misma escala, nunca se suman, y en un plano convierte al final a la unidad pedida.",
      visual: {
        type: "list",
        title: "La Fotocopia Ampliada",
        items: ["🖼️ Ampliar no deforma: misma forma, otro tamaño.", "✖️ Todos los lados se multiplican por la misma escala.", "🗺️ Escala 1 : 100 → 1 cm del plano = 1 m real."],
      },
    },
  ],
};
