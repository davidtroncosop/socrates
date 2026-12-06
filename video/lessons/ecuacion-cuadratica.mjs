// Metáfora: Los Aterrizajes del Balón — una cuadrática puede tocar el suelo en 2, 1 o 0 puntos: búscalos todos.
export default {
  id: "ecuacion-cuadratica",
  title: "Ecuación cuadrática",
  grade: "2° Medio",
  beats: [
    {
      say: "Piensa en un balón pateado al aire: puede tocar el suelo en dos puntos, rozarlo en uno o no tocarlo nunca. Por eso en equis al cuadrado igual cuarenta y nueve no te quedes solo con el siete: menos siete también sirve.",
      visual: { type: "lines", lines: ["x² = 49", "x = {{7}} o x = {{−7}}"] },
    },
    {
      say: "En el gráfico, las soluciones son exactamente los aterrizajes del balón: los puntos donde la parábola corta el eje equis. Aquí aterriza en dos y en tres.",
      visual: { type: "parabola", a: 1, h: 2.5, k: -0.25, window: [-1, 6, -2, 6], roots: [2, 3] },
      eq: "x² − 5x + 6 = 0",
    },
    {
      say: "Para encontrar esos aterrizajes sin graficar, factoriza: busca dos números que sumen cinco y multipliquen seis, el dos y el tres.",
      visual: { type: "lines", lines: ["suman 5, multiplican 6", "→ 2 y 3", "(x − 2)(x − 3) = 0"] },
    },
    {
      say: "Si una multiplicación da cero, uno de los factores vale cero. Equis menos dos es cero, o equis menos tres es cero. Los dos aterrizajes son dos y tres.",
      visual: { type: "lines", lines: ["x − 2 = 0 → x = {{2}}", "x − 3 = 0 → x = {{3}}"] },
      eq: "",
    },
    {
      say: "Si falta el número solo, como en equis al cuadrado más tres equis igual cero, saca equis de factor común: nunca la borres dividiendo por equis, porque perderías el aterrizaje en cero.",
      visual: { type: "lines", lines: ["x² + 3x = 0", "x(x + 3) = 0", "x = {{0}} o x = {{−3}}"] },
    },
    {
      say: "Paso a paso, con equis al cuadrado menos siete equis más diez igual cero. Paso uno: busca dos números que sumen siete y multipliquen diez. Paso dos: factoriza. Paso tres: iguala cada factor a cero.",
      visual: { type: "lines", lines: ["Paso 1: 2 y 5", "Paso 2: (x − 2)(x − 5) = 0", "Paso 3: x = {{2}} o x = {{5}}"] },
      eq: "",
    },
    {
      say: "Recuerda los aterrizajes del balón: una ecuación cuadrática puede tocar el suelo en dos, uno o cero puntos; búscalos todos factorizando e igualando cada factor a cero.",
      visual: {
        type: "list",
        title: "Los Aterrizajes del Balón",
        items: ["⚽ Puede tocar el suelo en 2, 1 o 0 puntos.", "🔍 Factoriza: suman b y multiplican c.", "0️⃣ Iguala cada factor a cero sin perder soluciones."],
      },
    },
  ],
};
