// Metáfora: El Cuentakilómetros — cuando una rueda pasa de 9 a 0, empuja un clic a la rueda de la izquierda.
export default {
  id: "base-numeros-mil",
  title: "Números hasta 10.000",
  grade: "6° Básico",
  beats: [
    {
      say: "En los números de cuatro cifras, cada posición vale diez veces la de su derecha: unidades, decenas, centenas y unidades de mil. Funciona igual que un cuentakilómetros de cuatro ruedas: cuando una rueda llega a nueve y suma uno, vuelve a cero y empuja un clic a la rueda de la izquierda.",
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
      say: "Lo mismo pasa al contar de cien en cien: de tres mil ochocientos sigue tres mil novecientos, y al sumar cien más las centenas llegan a diez y empujan al cuatro mil. Cuidado con la trampa del cero guardasillas: cinco mil veinticuatro se escribe cinco, cero, dos, cuatro, jamás quinientos veinticuatro; si una rueda queda vacía, el cero cuida ese asiento.",
      visual: {
        type: "tokens",
        groups: [
          { tile: "5", count: 1, label: "UM" },
          { tile: "0", count: 1, label: "⚠️ C vacía" },
          { tile: "2", count: 1, label: "D" },
          { tile: "4", count: 1, label: "U" },
        ],
      },
      eq: "3.900 + 100 = 4.000  ·  «cinco mil veinticuatro» = {{5.024}}",
    },
    {
      say: "Para comparar dos números de cuatro cifras, mira de izquierda a derecha hasta el primer dígito distinto: seis mil cuatrocientos ochenta y uno le gana a seis mil cuatrocientos treinta y nueve porque ocho supera a tres. Y para contar centenas completas, usa el truco de tapar las últimas dos cifras: en tres mil quinientos doce hay treinta y cinco centenas completas.",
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
      say: "Recuerda el cuentakilómetros: pasar de nueve empuja un clic a la rueda de la izquierda, pon siempre cero cuando una posición esté vacía para no achicar el número, y tapa dos cifras para contar las centenas completas.",
      visual: {
        type: "list",
        title: "El Cuentakilómetros",
        items: [
          "🪜 Cada 10 en una rueda empuja 1 clic a la izquierda.",
          "⚠️ Nunca borres el cero guardasillas: 5.024 ≠ 524.",
          "✋ Tapa las últimas 2 cifras para contar las centenas completas.",
        ],
      },
      eq: "",
    },
  ],
};
