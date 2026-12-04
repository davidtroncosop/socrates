// Metáfora: El Cuentakilómetros — cuando una rueda pasa de 9 a 0, empuja un clic a la rueda de la izquierda.
export default {
  id: "base-numeros-mil",
  title: "Números hasta 10.000",
  grade: "6° Básico",
  beats: [
    {
      say: "Imagina un cuentakilómetros de cuatro ruedas: unidades, decenas, centenas y unidades de mil. Cuando una rueda llega a nueve y suma uno, vuelve a cero y empuja un clic a la rueda de la izquierda.",
      visual: {
        type: "tokens",
        groups: [
          { tile: "1", count: 1, label: "UM" },
          { tile: "0", count: 1, label: "C" },
          { tile: "0", count: 1, label: "D" },
          { tile: "0", count: 1, label: "U" },
        ],
      },
      eq: "999 + 1 = {{1.000}}",
    },
    {
      say: "Lo mismo ocurre al contar de cien en cien: desde tres mil ochocientos sigue tres mil novecientos, y al sumar cien más la rueda de centenas llega a diez y empuja al cuatro mil.",
      visual: {
        type: "lines",
        lines: [
          "De 100 en 100:  3.800 → 3.900 → {{4.000}}",
          "«Cinco mil veinticuatro» = {{5.024}} (el 0 guarda las centenas)",
        ],
      },
      eq: "3.900 + 100 = {{4.000}}",
    },
    {
      say: "Para comparar dos números de cuatro cifras, revisa de izquierda a derecha hasta el primer dígito distinto. Y para saber cuántas centenas completas tiene un número, tapa sus últimas dos cifras: en tres mil quinientos doce hay treinta y cinco centenas completas.",
      visual: {
        type: "lines",
        lines: [
          "Compara 6.4[[8]]1 vs 6.4[[3]]9  →  8 > 3  ⇒  {{6.481}} es mayor",
          "Centenas completas en 3.512:  tapa 2 cifras → {{35}}",
        ],
      },
      eq: "Centenas completas en 3.512 = {{35}}",
    },
    {
      say: "Recuerda el cuentakilómetros: pasar de nueve empuja la cifra de la izquierda, pon cero cuando falte una posición, y tapa dos cifras para contar las centenas completas.",
      visual: {
        type: "list",
        title: "El Cuentakilómetros",
        items: [
          "🪜 Cada 10 en una rueda empuja 1 a la rueda de la izquierda.",
          "0️⃣ Si una posición está vacía (como 5.024), escríbela con 0.",
          "➗ Centenas completas = quita las últimas 2 cifras.",
        ],
      },
      eq: "",
    },
  ],
};
