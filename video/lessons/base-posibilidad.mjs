// Metáfora (3D): bolsas transparentes. Si todas son azules, sacar azul es
// seguro y sacar roja imposible; con verdes y rojas, ambas son posibles.
const bag = (balls) => ({ type: "urn3d", balls, out: [] });

export default {
  id: "base-posibilidad",
  title: "Seguro, posible o imposible",
  grade: "6° Básico",
  beats: [
    { say: "En esta bolsa todas las bolitas son azules. Si saco una, ¿de qué color sale? Azul, siempre: es seguro.", visual: bag([{ color: "blue", n: 6 }]), eq: "Azul: {{seguro}}" },
    { say: "¿Y sacar una roja? No hay ninguna roja: es imposible.", eq: "Roja: {{imposible}}" },
    { say: "Ahora una bolsa con cinco verdes y dos rojas. Sacar roja es posible: a veces pasa, a veces no.", visual: bag([{ color: "green", n: 5 }, { color: "red", n: 2 }]), eq: "Roja: {{posible}}" },
    { say: "Pero es más probable sacar verde: hay cinco verdes contra dos rojas.", eq: "Verde: 5 de 7   ·   Roja: 2 de 7" },
    {
      say: "Podemos ordenarlo como un termómetro: de imposible, frío, a seguro, caliente. Mientras más casos a favor, más a la derecha.",
      visual: { type: "board3d", axes: "x", x: [-0.1, 1.1], y: [-1, 1], ticks: { x: [{ at: 0, text: "imposible" }, { at: 0.5, text: "posible" }, { at: 1, text: "seguro" }] }, items: [
        { id: "r", kind: "point", at: [2 / 7, 0], label: "roja: 2 de 7", color: "red" },
        { id: "v", kind: "point", at: [5 / 7, 0], label: "verde: 5 de 7", color: "green" },
      ] },
      eq: "",
    },
    {
      say: "Recuerda: seguro pasa siempre, imposible nunca, y posible a veces. Es más probable lo que tiene más casos a favor.",
      visual: { type: "list", title: "Seguro, posible o imposible", items: ["✅ Seguro: pasa siempre", "🤞 Posible: a veces", "🚫 Imposible: nunca · más casos a favor = más probable"] },
    },
    {
      // Cierre: la metáfora v2 y su frase gancho (auditoría v2, Catalogo_Metaforas_190).
      say: "De imposible, cero, frío, a seguro, uno, caliente: todo lo posible queda en medio.",
      caption: "De «imposible» (0, frío) a «seguro» (1, caliente): todo lo posible queda en medio.",
      visual: { type: "cards", items: [{ icon: "🎲", title: "El Termómetro de la Certeza", text: "De «imposible» (0, frío) a «seguro» (1, caliente): todo lo posible queda en medio." }] },
      eq: "",
    },
  ],
};
