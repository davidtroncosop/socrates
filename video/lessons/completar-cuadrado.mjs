// Metáfora: La Esquina que Falta — x² + 6x es un cuadrado al que le falta una esquina de 3 × 3.
export default {
  id: "completar-cuadrado",
  title: "Completar el cuadrado y reducir",
  grade: "1° Medio",
  beats: [
    {
      say: "Mira la expresión equis al cuadrado más seis equis. Geométricamente es un cuadrado de lado equis al que le pegamos dos tiras iguales de ancho tres: tres equis arriba y tres equis al costado.",
      visual: {
        type: "area",
        show: 3,
        labels: { a: "x", b: "3", a2: "x²", ab: "3x", b2: "?" },
      },
      eq: "x² + 6x = x² + 3x + 3x",
    },
    {
      say: "Imagina el truco de la esquina que falta como un rompecabezas: abajo a la derecha queda un hueco cuadrado exacto de tres por tres, que mide nueve; parte el seis por la mitad y elévalo al cuadrado para cerrar el cuadrado grande.",
      visual: {
        type: "area",
        show: 4,
        labels: { a: "x", b: "3", a2: "x²", ab: "3x", b2: "3² = 9" },
      },
      eq: "Esquina = (6 ÷ 2)² = {{9}}",
    },
    {
      say: "Si sumas nueve para completar el cuadrado perfecto, también debes restar nueve afuera para no cambiar el valor original. Así, equis al cuadrado más seis equis es equis más tres al cuadrado, menos nueve.",
      visual: {
        type: "lines",
        lines: [
          "x² + 6x = x² + 6x + [[9]] − [[9]]",
          "x² + 6x = {{(x + 3)² − 9}}",
        ],
      },
      eq: "x² + 6x = {{(x + 3)² − 9}}",
    },
    {
      say: "Probemos con equis al cuadrado más cuatro equis más siete. La mitad de cuatro es dos, y dos al cuadrado es cuatro. Separamos siete como cuatro más tres y queda equis más dos al cuadrado, más tres.",
      visual: {
        type: "lines",
        lines: [
          "x² + 4x + 7 = (x² + 4x + [[4]]) + 3",
          "= {{(x + 2)² + 3}}",
        ],
      },
      eq: "x² + 4x + 7 = {{(x + 2)² + 3}}",
    },
    {
      say: "Y si te toca reducir una diferencia de cuadrados como equis más cuatro al cuadrado menos equis menos dos al cuadrado, desarrolla cada uno con cuidado y recuerda el signo menos delante del segundo paréntesis.",
      visual: {
        type: "lines",
        lines: [
          "(x + 4)² − (x − 2)²",
          "(x² + 8x + 16) − (x² − 4x + 4)",
          "= {{12x + 12}}",
        ],
      },
      eq: "coeficiente de x = {{12}}",
    },
    {
      say: "Recuerda la esquina que falta: equis al cuadrado más seis equis es un cuadrado al que le falta una esquina de tres por tres; súmala y réstala para no alterar la expresión.",
      visual: {
        type: "list",
        title: "La Esquina que Falta",
        items: [
          "📏 Divide el número de x por 2 y elévalo al cuadrado: (b ÷ 2)².",
          "➕ Suma esa esquina para cerrar (x + b/2)² y réstala afuera.",
          "⚠️ Al restar un paréntesis, cambia todos los signos de adentro.",
        ],
      },
      eq: "",
    },
  ],
};
