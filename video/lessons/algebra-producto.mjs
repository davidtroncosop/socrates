// Metáfora: El Plano de la Casa — (a+b)(c+d) es una casa de 4 piezas: multiplica cada pieza y súmalas.
const area = (show) => ({ type: "area", show, labels: { a: "x", b: "3", c: "2", a2: "x²", ab: "3x", ac: "2x", b2: "6" } });

export default {
  id: "algebra-producto",
  title: "Multiplicar expresiones algebraicas",
  grade: "8° Básico",
  beats: [
    {
      say: "Imagina el plano de una casa rectangular para calcular su área por piezas. Si un frente mide tres y el fondo tiene dos cuartos, equis y cinco, el tres multiplica a cada cuarto: tres equis más quince.",
      visual: { type: "lines", lines: ["3(x + 5)", "= 3 · x + 3 · 5", "= 3x + {{15}}"] },
    },
    {
      say: "¿Y si los dos lados tienen dos partes, como equis más tres por equis más dos? Dibuja el plano de la casa: un lado mide equis más tres y el otro, equis más dos.",
      visual: area(1),
      eq: "(x + 3)(x + 2)",
    },
    {
      say: "El plano queda dividido en cuatro piezas: equis por equis, equis al cuadrado; equis por tres, tres equis; equis por dos, dos equis; y la esquina de tres por dos, seis. Nunca te saltes las piezas del medio.",
      visual: area(4),
    },
    {
      say: "Junta las dos piezas semejantes del medio: tres equis más dos equis da cinco equis. El área total es equis al cuadrado más cinco equis más seis.",
      eq: "x² + 5x + 6",
    },
    {
      say: "Factorizar es leer el plano al revés. En seis equis más nueve, el tres es el lado común de las dos piezas: tres por, dos equis más tres.",
      visual: { type: "lines", lines: ["6x + 9", "= 3 · 2x + 3 · 3", "= {{3(2x + 3)}}"] },
      eq: "",
    },
    {
      say: "Recuerda el plano de la casa: multiplicar dos paréntesis es armar una casa de cuatro piezas; multiplica cada pieza y súmalas sin olvidar los términos del medio, y factoriza sacando el lado que se repite.",
      visual: {
        type: "list",
        title: "El Plano de la Casa",
        items: ["🏠 Dos paréntesis = casa de 4 piezas.", "✖️ Multiplica cada pieza y súmalas.", "↩️ Factorizar: saca el lado que se repite."],
      },
    },
  ],
};
