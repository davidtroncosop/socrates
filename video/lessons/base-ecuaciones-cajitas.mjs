// Metáfora: El Número bajo la Tapa — deshaz lo que le hicieron al número escondido y comprueba reemplazando.
export default {
  id: "base-ecuaciones-cajitas",
  title: "El número escondido",
  grade: "6° Básico",
  beats: [
    {
      say: "Imagina una caja cerrada con un número escondido adentro. Si la caja más cinco bolitas pesan lo mismo que doce bolitas, ¿qué número se esconde bajo la tapa?",
      visual: {
        type: "balance",
        x: 7,
        left: { bags: 1, balls: 5 },
        right: { balls: 12 },
      },
      eq: "□ + 5 = 12",
    },
    {
      say: "Para destapar la caja, deshaz lo que le hicieron: si le sumaron cinco, quita cinco bolitas de ambos lados de la balanza. Queda la caja sola igual a siete.",
      visual: {
        type: "balance",
        x: 7,
        left: { bags: 1, balls: 0 },
        right: { balls: 7 },
        reveal: true,
      },
      eq: "□ = 12 − 5 = {{7}}",
    },
    {
      say: "La misma idea sirve para las cuatro operaciones: si le restaron, suma; si lo multiplicaron, divide; y si lo dividieron, multiplica. Ojo con la trampa: nunca repitas la misma operación que acompaña a la caja; en caja menos cuatro igual a nueve, nunca restes cuatro al nueve, aplica siempre la operación contraria.",
      visual: {
        type: "lines",
        lines: [
          "□ − 4 = 9   →   □ = 9 + 4 = {{13}}",
          "5 · □ = 35   →   □ = 35 ÷ 5 = {{7}}",
          "□ ÷ 4 = 6   →   □ = 6 · 4 = {{24}}",
        ],
      },
      eq: "+ ↔ −   ·   × ↔ ÷",
    },
    {
      say: "Recuerda el número bajo la tapa: deshaz lo que le hicieron al número escondido aplicando la operación contraria, y después reemplaza el resultado para comprobar que la igualdad se cumple.",
      visual: {
        type: "list",
        title: "El Número bajo la Tapa",
        items: [
          "⚖️ Para despejar □, aplica la operación contraria al otro lado.",
          "⚙️ Suma se deshace con resta; multiplicación con división.",
          "🔁 Comprueba siempre reemplazando tu respuesta en la caja.",
          "⚠️ Trampa: nunca repitas la misma operación; siempre deshazla con la contraria.",
        ],
      },
      eq: "",
    },
  ],
};
