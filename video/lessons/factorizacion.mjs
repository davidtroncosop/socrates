// Metáfora: El Área al Revés — te dan las piezas de la casa y descubres sus medidas exteriores.
export default {
  id: "factorizacion",
  title: "Factorización",
  grade: "1° Medio",
  beats: [
    {
      say: "Cuando multiplicas paréntesis, te dan los lados y calculas el área. Factorizar es el área al revés: te entrego las piezas de la casa y tú descubres sus medidas exteriores.",
      visual: {
        type: "area",
        show: 4,
        labels: { a: "x", b: "2", c: "3", a2: "x²", ab: "2x", ac: "3x", b2: "6" },
      },
      eq: "x² + 5x + 6 = {{(x + 2)(x + 3)}}",
    },
    {
      say: "Para armar el rectángulo de equis al cuadrado más siete equis más doce, buscas dos números que sumen siete y multiplicados den doce: tres y cuatro. Los lados son equis más tres y equis más cuatro.",
      visual: {
        type: "area",
        show: 4,
        labels: { a: "x", b: "3", c: "4", a2: "x²", ab: "3x", ac: "4x", b2: "12" },
      },
      eq: "x² + 7x + 12 = {{(x + 3)(x + 4)}}",
    },
    {
      say: "El primer truco que siempre debes revisar es el factor común: en seis equis más dieciocho, ambos términos se dividen por seis. Sacas el seis afuera y queda seis por equis más tres.",
      visual: {
        type: "lines",
        lines: [
          "Factor común: 6x + 18",
          "Ambos son múltiplos de [[6]]",
          "6x + 18 = {{6(x + 3)}}",
        ],
      },
      eq: "6x + 18 = {{6(x + 3)}}",
    },
    {
      say: "Y si ves una resta de dos cuadrados exactos, como equis al cuadrado menos treinta y seis, es suma por diferencia: equis más seis por equis menos seis.",
      visual: {
        type: "lines",
        lines: [
          "Diferencia de cuadrados: a² − b² = (a + b)(a − b)",
          "x² − 36 = x² − 6² = {{(x + 6)(x − 6)}}",
        ],
      },
      eq: "x² − 36 = {{(x + 6)(x − 6)}}",
    },
    {
      say: "Recuerda el área al revés: factorizar es reescribir una suma como multiplicación de lados; revisa primero factor común, luego suma y producto, o diferencia de cuadrados.",
      visual: {
        type: "list",
        title: "El Área al Revés",
        items: [
          "🧱 1º Factor común: saca lo que divide a todos los términos.",
          "📦 2º Trinomio x² + bx + c: dos números que sumen b y multipliquen c.",
          "📏 3º Diferencia de cuadrados: a² − b² = (a + b)(a − b).",
        ],
      },
      eq: "",
    },
  ],
};
