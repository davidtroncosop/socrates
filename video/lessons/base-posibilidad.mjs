// Metáfora: El Termómetro de la Certeza — de imposible (0) a seguro (1), todo lo posible queda en medio.
export default {
  id: "base-posibilidad",
  title: "Seguro, posible o imposible",
  grade: "6° Básico",
  beats: [
    {
      say: "Imagina un termómetro de la certeza que va desde cero hasta cien por ciento. Si algo no puede pasar jamás, está en cero y es imposible. Si pasa sí o sí en todos los casos, está al máximo y es seguro.",
      visual: {
        type: "probspace",
        kind: "filter",
        heading: "Bolsa con 6 bolitas todas azules",
        items: ["A", "A", "A", "A", "A", "A"],
        keep: [0, 1, 2, 3, 4, 5],
        target: [0, 1, 2, 3, 4, 5],
        result: "Sacar azul = SEGURO  ·  Sacar roja = IMPOSIBLE",
      },
      eq: "Imposible (0)  ···  Posible  ···  Seguro (1)",
    },
    {
      say: "Todo lo que está entre medio es posible, pero unas cosas son más probables que otras: en una bolsa con siete verdes y dos naranjas, es mucho más probable sacar verde porque hay más casos a favor.",
      visual: {
        type: "probspace",
        kind: "filter",
        heading: "Bolsa mezclada: 5 verdes y 1 naranja",
        items: ["V", "V", "V", "V", "V", "N"],
        keep: [0, 1, 2, 3, 4, 5],
        target: [0, 1, 2, 3, 4],
        result: "Más probable: verde (5 de 6)",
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
