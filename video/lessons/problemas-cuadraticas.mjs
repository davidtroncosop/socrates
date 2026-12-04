// Metáfora (3D): un jardín de baldosas de 6 por 8. El ancho es x y el largo
// x + 2; el área 48 lleva a una cuadrática y se descarta la solución negativa.
const garden = { type: "board3d", x: [-1.5, 10], y: [-1.5, 7.5], axes: false, items: [
  { id: "g", kind: "tiles", x: 0, y: 0, w: 8, h: 6, color: "lime", byRow: true },
  { id: "l", kind: "seg", from: [0, -0.4], to: [8, -0.4], color: "blue", label: "largo: x + 2", dy: -0.45 },
  { id: "a", kind: "seg", from: [-0.4, 0], to: [-0.4, 6], color: "red", label: "ancho: x", dx: -0.9, dy: 0 },
] };

export default {
  id: "problemas-cuadraticas",
  title: "Problemas con ecuaciones cuadráticas",
  grade: "2° Medio",
  beats: [
    { say: "Un jardín rectangular mide dos metros más de largo que de ancho, y su área es cuarenta y ocho metros cuadrados. ¿Cuánto mide de ancho?", visual: garden, eq: "Área = 48 m²" },
    { say: "Llamamos x al ancho. El largo es x más dos, y el área es ancho por largo.", eq: "x(x + 2) = 48" },
    { say: "Queda una ecuación cuadrática: x al cuadrado, más dos x, menos cuarenta y ocho, igual a cero.", eq: "x² + 2x − 48 = 0" },
    { say: "Buscamos dos números que multiplicados den menos cuarenta y ocho, y sumados den dos: ocho y menos seis.", eq: "(x + 8)(x − 6) = 0" },
    { say: "Hay dos soluciones: seis, y menos ocho.", eq: "x = 6   o   x = −8" },
    { say: "Ahora pasa el filtro de la realidad: un largo no puede ser negativo. descartamos el menos ocho. El ancho es seis metros, y el largo, ocho.", eq: "x = {{6 m}}   ·   ~~−8~~" },
    { say: "Comprueba: seis por ocho, cuarenta y ocho.", eq: "6 · 8 = 48 {{✓}}" },
    {
      say: "Recuerda: nombra la incógnita, plantea la ecuación, resuelve, y revisa qué solución tiene sentido en el problema.",
      visual: { type: "list", title: "Problemas cuadráticos", items: ["✏️ Nombra la incógnita", "🧮 Plantea y resuelve", "🤔 Descarta lo que no tiene sentido (largos o tiempos negativos)"] },
      eq: "",
    },
    {
      // Cierre: la metáfora v2 y su frase gancho (auditoría v2, Catalogo_Metaforas_190).
      say: "La ecuación da dos respuestas; la realidad descarta la imposible, como un largo o un tiempo negativo.",
      visual: { type: "cards", items: [{ icon: "📉", title: "El Filtro de la Realidad", text: "La ecuación da dos respuestas; la realidad descarta la imposible, como un largo o un tiempo negativo." }] },
      eq: "",
    },
  ],
};
