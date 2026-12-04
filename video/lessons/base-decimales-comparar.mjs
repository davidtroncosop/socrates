// Metáfora: El Desempate con Ceros — rellena con ceros hasta igualar el largo: 0,40 le gana a 0,35.
export default {
  id: "base-decimales-comparar",
  title: "Comparar decimales",
  grade: "6° Básico",
  beats: [
    {
      say: "¿Qué número es más grande: cero coma cuatro o cero coma treinta y cinco? Mucha gente cae en la trampa de mirar treinta y cinco versus cuatro. Usa el desempate con ceros.",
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
      say: "Agregar ceros al final de un decimal no cambia su valor. Así cero coma cuatro se convierte en cero coma cuarenta, y ahora ves al instante que cuarenta centésimos le ganan a treinta y cinco.",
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
      say: "También puedes pasar una fracción a decimal dividiendo el de arriba por el de abajo, o escribir un decimal como fracción poniendo tantos ceros abajo como cifras decimales tenga.",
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
      say: "Recuerda el desempate con ceros: nunca te dejes engañar por el largo del número; rellena con ceros a la derecha hasta que tengan las mismas cifras y compara de izquierda a derecha.",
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
