// Metáfora: El Desempate con Ceros — rellena con ceros hasta igualar el largo: 0,40 le gana a 0,35.
export default {
  id: "base-decimales-comparar",
  title: "Comparar decimales",
  grade: "6° Básico",
  beats: [
    {
      say: "Un número decimal representa enteros antes de la coma y partes más pequeñas que uno después de la coma. ¿Qué es más grande: cero coma cuatro o cero coma treinta y cinco? Mucha gente cae en la trampa de mirar treinta y cinco versus cuatro, pero el truco infalible es el desempate con ceros.",
      visual: {
        type: "bar",
        parts: 10,
        filled: 4,
        partLabel: "0,1",
        total: "0,4 = 0,40 (40 centésimos)",
        caption: "0,40 es mayor que 0,35",
      },
      eq: "0,4 = {{0,40}}  >  0,35",
    },
    {
      say: "Agregar ceros a la derecha de un decimal nunca cambia su valor, solo empareja el largo para comparar limpio. En la recta numérica ves al instante que cero coma cuatro, o sea cero coma cuarenta, queda más a la derecha que cero coma treinta y cinco.",
      visual: {
        type: "numberline",
        min: 0,
        max: 1,
        every: 0.2,
        arrows: [
          { from: 0, to: 0.35, label: "0,35", color: "#d97706", row: 0 },
          { from: 0, to: 0.4, label: "0,40 > 0,35", color: "#047857", row: 1 },
        ],
      },
      eq: "0,40 > 0,35   (⚠️ más largo NO es más grande)",
    },
    {
      say: "Hagamos otro ejemplo: compara uno coma tres con uno coma veintiocho. Rellena con un cero para tener uno coma treinta versus uno coma veintiocho: como treinta es mayor que veintiocho, uno coma tres es el mayor.",
      visual: {
        type: "lines",
        lines: [
          "Compara 1,3 con 1,28:",
          "Empareja con ceros:  1,[[30]]  vs  1,[[28]]",
          "Como 30 > 28  ⇒  {{1,3 > 1,28}}",
        ],
      },
      eq: "1,30 > 1,28",
    },
    {
      say: "También puedes pasar una fracción a decimal dividiendo el de arriba por el de abajo, o escribir un decimal como fracción poniendo abajo un uno con tantos ceros como cifras decimales tenga.",
      visual: {
        type: "lines",
        lines: [
          "3/4 = 3 ÷ 4 = {{0,75}}",
          "0,42 (2 decimales) = {{42 / 100}}",
        ],
      },
      eq: "0,42 = {{42/100}}",
    },
    {
      say: "Recuerda el desempate con ceros: nunca te dejes engañar por el largo del número; agrega ceros a la derecha para igualar la cantidad de decimales y compara de izquierda a derecha.",
      visual: {
        type: "list",
        title: "El Desempate con Ceros",
        items: [
          "0️⃣ Agrega ceros al final para igualar decimales (0,4 → 0,40).",
          "⚠️ Más cifras decimales NO significa un número más grande.",
          "➗ Fracción a decimal: divide numerador ÷ denominador.",
        ],
      },
      eq: "",
    },
  ],
};
