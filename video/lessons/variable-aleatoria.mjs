// Metáfora: Etiquetar el Azar y su Punto de Equilibrio — ponle un número a cada resultado; la esperanza es donde la balanza se equilibra.
// y arma columnas 3D de probabilidad que siempre suman 1.
export default {
  id: "variable-aleatoria",
  title: "Variable aleatoria",
  grade: "2° Medio",
  beats: [
    {
      say: "Imagina que le pegas una etiqueta con un número a cada resultado de un juego de azar. Eso es una variable aleatoria: etiquetar el azar con números.",
      visual: {
        type: "cards",
        items: [{ icon: "🏷️", title: "Etiquetar el azar", text: "Cada resultado aleatorio lleva un número X" }],
      },
    },
    {
      say: "Lanzamos tres monedas y la etiqueta X cuenta cuántas caras salen. Hay ocho resultados posibles: desde cero caras hasta tres caras.",
      visual: {
        type: "table",
        headers: ["X (caras)", "Resultados posibles", "Casos"],
        rows: [
          ["0", "SSS", "1"],
          ["1", "CSS · SCS · SSC", "3"],
          ["2", "CCS · CSC · SCC", "3"],
          ["3", "CCC", "1"],
        ],
        highlight: 2,
      },
      eq: "3 monedas: 8 casos posibles",
    },
    {
      say: "Si apilamos las probabilidades en barras, vemos la distribución de X: un octavo, tres octavos, tres octavos y un octavo. Todas las barras siempre suman uno.",
      visual: {
        type: "bars3d",
        bars: [
          { label: "X = 0", value: 0.125, display: "1/8", color: "slate" },
          { label: "X = 1", value: 0.375, display: "3/8", color: "blue" },
          { label: "X = 2", value: 0.375, display: "3/8", color: "blue" },
          { label: "X = 3", value: 0.125, display: "1/8", color: "slate" },
        ],
        ymax: 0.5,
        badgeTitle: "Suma total",
        badge: "1/8 + 3/8 + 3/8 + 1/8 = 1",
      },
      eq: "P(X = 1) = {{3/8}}",
    },
    {
      say: "Ojo: los valores de la etiqueta no son igual de probables. Sacar dos caras ocurre tres veces más que sacar tres caras, porque hay tres caminos distintos para lograrlo.",
      visual: {
        type: "bars3d",
        bars: [
          { label: "X = 0", value: 0.125, display: "1/8", color: "slate" },
          { label: "X = 1", value: 0.375, display: "3/8", color: "blue" },
          { label: "X = 2", value: 0.375, display: "3/8", color: "amber" },
          { label: "X = 3", value: 0.125, display: "1/8", color: "slate" },
        ],
        ymax: 0.5,
        highlight: 2,
        badgeTitle: "3 caminos para X = 2",
        badge: "CCS · CSC · SCC",
      },
      eq: "",
    },
    {
      say: "El valor esperado es el punto de equilibrio: si pones cada valor en una balanza con el peso de su probabilidad, es donde la balanza queda pareja, el promedio a la larga. En una ruleta pareja con premios de uno, dos, tres y cuatro puntos, cada valor pesa un cuarto y el promedio es dos coma cinco.",
      visual: {
        type: "bars3d",
        bars: [
          { label: "1 pt", value: 0.25, display: "1/4", color: "blue" },
          { label: "2 pts", value: 0.25, display: "1/4", color: "blue" },
          { label: "3 pts", value: 0.25, display: "1/4", color: "green" },
          { label: "4 pts", value: 0.25, display: "1/4", color: "green" },
        ],
        ymax: 0.4,
        badgeTitle: "Valor esperado",
        badge: "E(X) = 2,5 puntos",
      },
      eq: "E(X) = (1 + 2 + 3 + 4) ÷ 4 = {{2,5}}",
    },
    {
      say: "Recuerda: etiqueta el azar y busca su punto de equilibrio. Ponle un número a cada resultado, cuenta los caminos de cada valor para armar sus probabilidades que suman uno, y el valor esperado es donde la balanza se equilibra.",
      visual: {
        type: "list",
        title: "Etiquetar el Azar y su Punto de Equilibrio",
        items: [
          "🎯 Asigna un número X a cada resultado del experimento.",
          "🔢 Cuenta cuántos caminos dan cada valor; las probabilidades suman 1.",
          "📈 Valor esperado: el promedio a la larga de X.",
        ],
      },
      eq: "",
    },
  ],
};
