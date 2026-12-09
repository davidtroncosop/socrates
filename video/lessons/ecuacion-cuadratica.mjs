// Metáfora: Los Aterrizajes del Balón — una cuadrática puede tocar el suelo en 2, 1 o 0 puntos: búscalos todos.
export default {
  id: "ecuacion-cuadratica",
  title: "Ecuación cuadrática",
  grade: "2° Medio",
  beats: [
    {
      say: "Equis al cuadrado es cuarenta y nueve. ¿Qué número al cuadrado da cuarenta y nueve? El siete. Pero también menos siete: menos por menos es más.",
      visual: { type: "parabola", a: 1, h: 0, k: -49, window: [-9, 9, -55, 25], roots: [-7, 7] },
      eq: "x² = 49  →  x = {{7}} o x = {{−7}}",
    },
    {
      say: "En el gráfico, las soluciones son exactamente los aterrizajes del balón: los puntos donde la parábola corta el eje equis. Aquí aterriza en dos y en tres.",
      visual: { type: "parabola", a: 1, h: 2.5, k: -0.25, window: [-1, 6, -2, 6], roots: [2, 3] },
      eq: "x² − 5x + 6 = 0",
    },
    {
      say: "Para factorizar equis al cuadrado menos cinco equis más seis, busca dos números que multiplicados den seis y sumados den menos cinco: menos dos y menos tres. Por eso las raíces, dos y tres, suman cinco, es decir, menos be.",
      visual: { type: "lines", lines: ["Factores: (−2) + (−3) = −5 (b)  ·  (−2)(−3) = 6 (c)", "(x − 2)(x − 3) = 0", "Raíces: 2 + 3 = {{5}} (−b)"] },
    },
    {
      say: "Si una multiplicación da cero, uno de los factores vale cero. Equis menos dos es cero, o equis menos tres es cero. Los dos aterrizajes son dos y tres.",
      visual: { type: "lines", lines: ["x − 2 = 0 → x = {{2}}", "x − 3 = 0 → x = {{3}}"] },
      eq: "",
    },
    {
      say: "Si no hay número solo, como equis al cuadrado más tres equis, saca equis de factor común: equis por equis más tres. Las soluciones son cero y menos tres.",
      visual: { type: "parabola", a: 1, h: -1.5, k: -2.25, window: [-5, 2, -4, 6], roots: [-3, 0] },
      eq: "x(x + 3) = 0  →  x = {{0}} o x = {{−3}}",
    },
    {
      say: "Paso a paso, con equis al cuadrado menos trece equis más veintidós igual cero. Paso uno: busca dos raíces que sumen trece, menos be, y multipliquen veintidós: dos y once. Paso dos: factoriza. Paso tres: iguala cada factor a cero.",
      visual: { type: "lines", lines: ["Paso 1: raíces suman −b = 13 y multiplican 22 → 2 y 11", "Paso 2: (x − 2)(x − 11) = 0", "Paso 3: x = {{2}} o x = {{11}}"] },
      eq: "x² − 13x + 22 = 0",
    },
    {
      say: "Recuerda: una ecuación cuadrática puede tener dos soluciones. Las raíces suman menos be y multiplican ce; factoriza y haz cero cada factor.",
      visual: {
        type: "list",
        title: "Los Aterrizajes del Balón",
        items: ["🎯 Puede tener dos soluciones (cortes con el eje x).", "💡 En x² + bx + c = 0, las raíces suman −b y multiplican c.", "0️⃣ Cada factor igual a cero."],
      },
      eq: "",
    },
  ],
};
