// Metáfora: La Raíz con Doble Signo — arma el cuadrado perfecto, saca raíz a ambos lados y nunca olvides ±.
export default {
  id: "ecuacion-completar",
  title: "Completar el cuadrado para resolver",
  grade: "2° Medio",
  beats: [
    {
      say: "Para resolver una ecuación cuadrática como equis al cuadrado más cuatro equis igual a doce, armamos primero un cuadrado perfecto para poder aplicar la raíz con doble signo: repartimos cuatro equis en dos tiras de dos equis.",
      visual: {
        type: "area",
        show: 3,
        labels: { a: "x", b: "2", a2: "x²", ab: "2x", b2: "?" },
      },
      eq: "x² + 4x = 12",
    },
    {
      say: "La esquina que falta mide dos por dos, igual a cuatro. Para mantener equilibrada la ecuación, sumamos ese cuatro en ambos lados: a la izquierda se cierra equis más dos al cuadrado, y a la derecha doce más cuatro da dieciséis.",
      visual: {
        type: "area",
        show: 4,
        labels: { a: "x", b: "2", a2: "x²", ab: "2x", b2: "4" },
      },
      eq: "(x + 2)² = 12 + 4 = {{16}}",
    },
    {
      say: "Aquí llega el truco de la raíz con doble signo: imagina una moneda de dos caras, una con más y otra con menos. Al sacar raíz cuadrada a ambos lados siempre salen ambas caras, el más menos, porque tanto más cuatro como menos cuatro al cuadrado dan dieciséis.",
      visual: {
        type: "lines",
        lines: [
          "(x + 2)² = 16  →  x + 2 = [[±4]]",
          "Con +4:  x = 4 − 2 = {{2}}",
          "Con −4:  x = −4 − 2 = {{−6}}",
        ],
      },
      eq: "x = {{2}}  o  x = {{−6}}",
    },
    {
      say: "Y si el término libre venía a la izquierda, como en equis al cuadrado menos diez equis menos once igual a cero, pásalo primero a la derecha y suma la mitad de diez al cuadrado, veinticinco, en ambos lados.",
      visual: {
        type: "lines",
        lines: [
          "x² − 10x = 11",
          "Suma 5² = 25:  (x − 5)² = 11 + 25 = {{36}}",
          "x − 5 = ±6  →  x = {{11}} o x = {{−1}}",
        ],
      },
      eq: "(x − 5)² = {{36}}",
    },
    {
      say: "Recuerda la raíz con doble signo: deja equis al cuadrado más be equis a un lado, suma la mitad de be al cuadrado en ambos lados para armar el cuadrado perfecto, saca raíz y nunca olvides el más menos.",
      visual: {
        type: "list",
        title: "La Raíz con Doble Signo",
        items: [
          "📦 Pasa el término libre a la derecha: x² + bx = c.",
          "⚖️ Suma (b ÷ 2)² en AMBOS lados para formar (x + b/2)² = k.",
          "√ Saca raíz recordando siempre el doble signo: ±√k.",
        ],
      },
      eq: "",
    },
  ],
};
