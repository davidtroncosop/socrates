// Metáfora: El Termómetro de la Certeza — de imposible (0) a seguro (1), todo lo posible queda en medio.
export default {
  id: "base-posibilidad",
  title: "Seguro, posible o imposible",
  grade: "6° Básico",
  beats: [
    {
      say: "La posibilidad indica qué tan seguro, probable o imposible es que ocurra un suceso al azar. Imagina un termómetro de la certeza que va desde cero hasta cien por ciento: si algo no puede pasar jamás, está en cero y es imposible; si pasa sí o sí en todos los casos, está al máximo y es seguro.",
      visual: {
        type: "prob_urn3d",
        groups: [{ color: "blue", count: 6, label: "Azul", highlight: true }],
        badgeTitle: "6 de 6 azules",
        badge: "Azul = SEGURO · Roja = IMPOSIBLE",
      },
      eq: "Imposible (0)  ···  Posible  ···  Seguro (1)",
    },
    {
      say: "Todo lo que está entre medio es posible, pero unas cosas son más probables que otras: en una urna con cinco bolitas verdes y una naranja, es mucho más probable sacar verde porque hay cinco casos a favor de seis.",
      visual: {
        type: "prob_urn3d",
        groups: [
          { color: "green", count: 5, label: "Verde", highlight: true },
          { color: "amber", count: 1, label: "Naranja" },
        ],
        badgeTitle: "Más probable",
        badge: "Verde (5 de 6)",
      },
      eq: "Más casos a favor = más probable",
    },
    {
      say: "Lo mismo en una ruleta de ocho partes iguales con dos zonas amarillas y seis grises: como seis es más que dos, es más probable que NO salga amarillo.",
      visual: {
        type: "pie",
        slices: [
          { label: "Amarillo (2)", value: 2, text: "2" },
          { label: "No amarillo (6)", value: 6, text: "6" },
        ],
        total: "8 partes",
      },
      eq: "6 partes > 2 partes ⇒ más probable NO amarillo",
    },
    {
      say: "Recuerda el termómetro de la certeza: cero casos es imposible, todos los casos es seguro, y en los casos posibles siempre gana el evento que tenga mayor cantidad de opciones a favor.",
      visual: {
        type: "list",
        title: "El Termómetro de la Certeza",
        items: [
          "🚫 Imposible: 0 casos a favor (nunca puede ocurrir).",
          "🎯 Seguro: todos los casos están a favor (ocurre siempre).",
          "📈 Entre dos sucesos posibles, es más probable el que tiene más casos.",
        ],
      },
      eq: "",
    },
  ],
};
