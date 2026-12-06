// Metáfora: El Arco del Balón — si a > 0 abre arriba; si a < 0, abajo. Vértice en −b/(2a).
export default {
  id: "funcion-cuadratica",
  title: "Función cuadrática",
  grade: "2° Medio",
  beats: [
    {
      say: "Cuando lanzas un balón hacia arriba, su vuelo dibuja un arco que sube, llega a una punta y baja. Ese arco del balón es una parábola, con a negativo porque abre hacia abajo.",
      visual: { type: "parabola", a: -1, h: 3, k: 9, window: [-1, 7, -2, 11] },
    },
    {
      say: "Las funciones con equis al cuadrado siempre dibujan parábolas. En equis al cuadrado menos seis equis más cinco, el número a que acompaña a equis al cuadrado es positivo, así que abre hacia arriba como una sonrisa.",
      visual: { type: "parabola", a: 1, h: 3, k: -4, window: [-2, 8, -6, 10] },
      eq: "f(x) = x² − 6x + 5",
    },
    {
      say: "La punta del arco se llama vértice. Se ubica en equis igual a menos be dividido en dos a: seis dividido en dos da tres, y al evaluar f de tres sale menos cuatro.",
      visual: { type: "parabola", a: 1, h: 3, k: -4, window: [-2, 8, -6, 10], vertex: true },
      eq: "x = 6 ÷ 2 = 3",
    },
    {
      say: "La parábola corta el eje y justo en el número solo, el que no tiene equis: aquí cinco.",
      visual: { type: "parabola", a: 1, h: 3, k: -4, window: [-2, 8, -6, 10], vertex: true, yint: true },
      eq: "f(0) = 5",
    },
    {
      say: "Para evaluar un punto, reemplaza con cuidado: en equis al cuadrado menos cuatro, f de tres es nueve menos cuatro, cinco. Ojo: tres al cuadrado es nueve, nunca seis.",
      visual: { type: "lines", lines: ["f(x) = x² − 4", "f(3) = 3 · 3 − 4", "= {{5}}"] },
      eq: "",
    },
    {
      say: "Recuerda el arco del balón: si a es positivo la parábola abre hacia arriba y si a es negativo abre hacia abajo; su vértice está en menos be partido en dos a, y corta el eje y en ce.",
      visual: {
        type: "list",
        title: "El Arco del Balón",
        items: ["⚽ a > 0 abre arriba; a < 0 abre abajo.", "📍 Vértice: x = −b ÷ (2a).", "↕️ Corta el eje y en c."],
      },
    },
  ],
};
