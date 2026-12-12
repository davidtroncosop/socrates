// Metáfora: Los Aterrizajes del Balón — una cuadrática puede tocar el suelo en 2, 1 o 0 puntos: búscalos todos.
export default {
  id: "ecuacion-cuadratica",
  title: "Ecuación cuadrática",
  grade: "2° Medio",
  beats: [
    {
      say: "Una ecuación cuadrática es una igualdad donde la incógnita aparece al cuadrado, con la forma a equis al cuadrado más be equis más ce igual cero. Resolverla significa encontrar los aterrizajes del balón: los puntos donde la parábola toca el eje equis.",
      visual: { type: "parabola", a: 1, h: 2.5, k: -0.25, window: [-1, 6, -2, 6], roots: [2, 3] },
      eq: "ax² + bx + c = 0   →   cortes con el eje x",
    },
    {
      say: "Primer caso rápido: equis al cuadrado igual cuarenta y nueve. ¿Qué número al cuadrado da cuarenta y nueve? El siete, pero cuidado: también menos siete, porque menos por menos es más. Siempre salen dos signos al sacar raíz.",
      visual: { type: "parabola", a: 1, h: 0, k: -49, window: [-9, 9, -55, 25], roots: [-7, 7] },
      eq: "x² = 49  →  x = {{+7}} o x = {{−7}}",
    },
    {
      say: "Segundo caso, trinomio completo: equis al cuadrado menos cinco equis más seis igual cero. Usa el truco de suma y producto: busca dos números que multiplicados den seis y sumados den menos cinco, menos dos y menos tres.",
      visual: { type: "lines", lines: ["x² − 5x + 6 = 0", "Suma = −5  ·  Producto = 6  →  −2 y −3", "(x − 2)(x − 3) = 0"] },
      eq: "(x − 2)(x − 3) = 0",
    },
    {
      say: "Si una multiplicación da cero, al menos uno de sus factores vale cero. Igualas equis menos dos a cero y equis menos tres a cero: los dos aterrizajes son dos y tres.",
      visual: { type: "lines", lines: ["x − 2 = 0  →  x = {{2}}", "x − 3 = 0  →  x = {{3}}"] },
      eq: "Raíces: x = {{2}} y x = {{3}}",
    },
    {
      say: "Tercer caso, cuando falta el número solo: equis al cuadrado más tres equis igual cero. Factoriza sacando equis: equis por equis más tres igual cero, así las soluciones son cero y menos tres. Ojo con la trampa: nunca dividas todo por equis, porque borras la solución equis igual cero.",
      visual: { type: "parabola", a: 1, h: -1.5, k: -2.25, window: [-5, 2, -4, 6], roots: [-3, 0] },
      eq: "x(x + 3) = 0  →  x = {{0}} o x = {{−3}}",
    },
    {
      say: "Paso a paso con equis al cuadrado menos trece equis más veintidós igual cero. Busca dos números que sumen menos trece y multipliquen veintidós: menos dos y menos once. Factoriza e iguala cada paréntesis a cero: equis vale dos u once.",
      visual: { type: "lines", lines: ["Paso 1: (−2) + (−11) = −13  y  (−2)(−11) = 22", "Paso 2: (x − 2)(x − 11) = 0", "Paso 3: x = {{2}} o x = {{11}}"] },
      eq: "x² − 13x + 22 = 0",
    },
    {
      say: "Recuerda los aterrizajes del balón: una ecuación cuadrática igualada a cero suele tener dos soluciones. Factoriza, iguala cada factor a cero, no olvides el doble signo al sacar raíz y jamás dividas por equis.",
      visual: {
        type: "list",
        title: "Los Aterrizajes del Balón",
        items: [
          "🎯 Iguala a 0: las soluciones son donde la parábola toca el eje x.",
          "➕➖ En x² = k siempre salen dos respuestas: +√k y −√k.",
          "0️⃣ Factoriza e iguala cada paréntesis a cero.",
          "⚠️ Nunca dividas por x: perderías la solución x = 0.",
        ],
      },
      eq: "",
    },
  ],
};
