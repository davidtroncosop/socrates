// Metáfora: multiplicar es calcular el área de un rectángulo por partes.
const area = (show) => ({ type: "area", show, labels: { a: "x", b: "5", c: "2", a2: "x²", ab: "5x", ac: "2x", b2: "10" } });

export default {
  id: "algebra-producto",
  title: "Multiplicar expresiones algebraicas",
  grade: "8° Básico",
  beats: [
    {
      say: "Cuatro por, abre paréntesis, equis más tres. El cuatro multiplica a cada parte: cuatro equis más doce. Es un rectángulo de alto cuatro con dos pedazos.",
      visual: { type: "area", show: 2, labels: { a: "x", b: "3", d: "4", a2: "4x", ab: "12" } },
      eq: "4(x + 3) = 4x + {{12}}",
    },
    {
      say: "¿Y equis más cinco por equis más dos? Piensa en un rectángulo: un lado mide equis más cinco, el otro equis más dos.",
      visual: area(1),
      eq: "(x + 5)(x + 2)",
    },
    {
      say: "El rectángulo se divide en cuatro partes. Equis por equis, equis al cuadrado. Equis por cinco, cinco equis. Equis por dos, dos equis. Y cinco por dos, diez.",
      visual: area(4),
    },
    {
      say: "Junta las partes del medio: cinco equis más dos equis, siete equis. El área completa es equis al cuadrado más siete equis más diez. Ojo con la trampa: nunca multipliques solo los extremos olvidando los términos del medio ni dejes sin multiplicar el segundo término dentro de un paréntesis.",
      visual: area(4),
      eq: "x² + 7x + 10",
    },
    {
      say: "Factorizar es el camino de vuelta: buscar los lados del rectángulo. En ocho equis más doce, el cuatro está en los dos: cuatro por, dos equis más tres.",
      visual: { type: "area", show: 2, labels: { a: "2x", b: "3", d: "4", a2: "8x", ab: "12" } },
      eq: "8x + 12 = 4(2x + {{3}})",
    },
    {
      say: "Recuerda: el número de afuera multiplica a todo lo de adentro. Dos paréntesis forman un rectángulo de cuatro partes. Y factorizar es encontrar los lados.",
      visual: {
        type: "list",
        title: "El Plano de la Casa",
        items: ["✖️ El de afuera multiplica a todo.", "🟦 (x + a)(x + b): cuatro partes.", "↩️ Factorizar: buscar los lados.", "⚠️ Trampa: nunca olvides los términos del medio ni el segundo término."],
      },
    },
  ],
};
