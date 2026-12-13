// Metáfora: El Borrador de Fracciones — multiplica todo por el MCM, incluso los enteros sueltos.
export default {
  id: "ecuaciones-fracciones",
  title: "Ecuaciones con fracciones",
  grade: "1° Medio",
  beats: [
    {
      say: "Una ecuación con fracciones es una igualdad donde la incógnita o los números aparecen divididos por denominadores; resolverla consiste en eliminar primero esos denominadores para despejar. Usa el borrador de fracciones: multiplica ambos platos de la balanza por el mínimo común múltiplo.",
      visual: {
        type: "balance",
        x: 12,
        left: { halves: 1, balls: 2 },
        right: { balls: 8 },
      },
      eq: "x/2 + 2 = 8",
    },
    {
      say: "En equis medios más dos igual a ocho, el denominador es dos. Multiplicamos absolutamente todo por dos: la mitad se vuelve una bolsa entera, dos pasa a cuatro y ocho pasa a dieciséis.",
      visual: {
        type: "balance",
        x: 12,
        left: { bags: 1, balls: 4 },
        right: { balls: 16 },
      },
      eq: "[[× 2]]  →  x + 4 = 16  →  x = {{12}}",
    },
    {
      say: "Ahora con dos denominadores distintos: equis cuartos más equis sextos igual a cinco. El mínimo común múltiplo entre cuatro y seis es doce.",
      visual: {
        type: "lines",
        lines: [
          "x/4 + x/6 = 5   (MCM de 4 y 6 = [[12]])",
          "12·(x/4) + 12·(x/6) = 12·5",
          "3x + 2x = 60  →  5x = 60  →  x = {{12}}",
        ],
      },
      eq: "x = {{12}}",
    },
    {
      say: "Ojo con el error más común: si hay un entero suelto como el cinco, también debes multiplicarlo por doce. Si lo olvidas, la balanza se desequilibra.",
      visual: {
        type: "cards",
        items: [
          { icon: "⚠️", title: "Multiplica CADA término", text: "Incluso los enteros sueltos van multiplicados por el MCM" },
        ],
      },
      eq: "",
    },
    {
      say: "Recuerda el borrador de fracciones: multiplica todos los términos por el mínimo común múltiplo, incluidos los enteros sueltos, y las fracciones desaparecen en un solo paso.",
      visual: {
        type: "list",
        title: "El Borrador de Fracciones",
        items: [
          "⚖️ Busca el MCM de todos los denominadores.",
          "✖️ Multiplica CADA término de ambos lados (también los enteros).",
          "🎯 Simplifica y resuelve la ecuación entera resultante.",
        ],
      },
      eq: "",
    },
  ],
};
