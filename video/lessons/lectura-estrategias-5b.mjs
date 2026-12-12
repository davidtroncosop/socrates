// Metáfora: La Maleta del Viaje — resumir es empacar lo esencial para un viaje corto y dejar fuera los detalles.
const bees = "Las abejas cumplen un rol vital: al recolectar polen para alimentarse, polinizan miles de plantas que producen frutos y semillas. Algunas abejas tienen rayas más oscuras que otras.";
const beesA = "Las abejas cumplen un rol vital: al recolectar polen para alimentarse, {{polinizan miles de plantas que producen frutos y semillas}}. Algunas abejas tienen rayas más oscuras que otras.";
const beesB = "Las abejas cumplen un rol vital: al recolectar polen para alimentarse, {{polinizan miles de plantas que producen frutos y semillas}}. ~~Algunas abejas tienen rayas más oscuras que otras.~~";

export default {
  id: "lectura-estrategias-5b",
  title: "Resumen e ideas principales",
  grade: "5° Básico",
  beats: [
    {
      say: "La idea principal es el mensaje más importante de un texto, y resumir consiste en decir esa idea con menos palabras. Imagina hacer la maleta para un viaje corto: no cabe todo, así que empacas solo lo esencial y dejas fuera los detalles que sobran.",
      visual: { type: "cards", items: [{ icon: "🧳", title: "La Maleta del Viaje", text: "Empaca la idea principal y deja fuera los detalles" }] },
    },
    {
      say: "Lee: Las abejas cumplen un rol vital: al recolectar polen para alimentarse, polinizan miles de plantas que producen frutos y semillas. Algunas abejas tienen rayas más oscuras que otras.",
      visual: { type: "passage", text: bees },
    },
    {
      say: "Usa siempre dos preguntas clave. Primera pregunta: ¿de qué habla el texto? De las abejas y lo que hacen por las plantas.",
      visual: { type: "passage", text: beesA, notes: [{ label: "¿De qué habla?", text: "De las abejas y las plantas" }] },
    },
    {
      say: "Segunda pregunta: ¿qué es lo más importante que dice? Que al alimentarse polinizan las plantas que dan frutos y semillas. Lo de las rayas es un detalle curioso que se queda fuera de la maleta.",
      visual: {
        type: "passage",
        text: beesB,
        notes: [
          { label: "¿De qué habla?", text: "De las abejas y las plantas" },
          { label: "Idea principal", text: "Polinizan plantas que dan frutos y semillas" },
        ],
      },
    },
    {
      say: "El resumen cabe en una sola oración: las abejas polinizan plantas que producen frutos y semillas. Cuidado con la trampa más común: resumir jamás es copiar la primera frase sin pensar ni meter tu propia opinión.",
      visual: {
        type: "cards",
        items: [
          { icon: "✅", title: "Buen resumen", text: "Las abejas polinizan plantas que producen frutos y semillas." },
          { icon: "⚠️", title: "Evita la trampa", text: "No copies detalles ni agregues opiniones que no están en el texto" },
        ],
      },
    },
    {
      say: "En un texto de instrucciones, lo esencial que va en la maleta son los pasos en orden: primero, luego, al final. Que el papel sea de cualquier color es un detalle.",
      visual: {
        type: "passage",
        text: "Para armar un volantín necesitas dos varillas, papel y cuerda. {{Primero}} se cruzan las varillas, {{luego}} se pega el papel tenso y {{al final}} se amarra la cuerda. ~~El papel puede ser de cualquier color.~~",
        notes: [{ label: "Lo esencial", text: "Los pasos, en orden" }],
      },
    },
    {
      say: "Recuerda la maleta del viaje: pregunta de qué habla el texto y qué es lo más importante, empaca solo lo esencial en tus palabras, y nunca metas detalles sueltos ni opiniones tuyas.",
      visual: {
        type: "list",
        title: "La Maleta del Viaje",
        items: [
          "❓ 1. ¿De qué habla? · 2. ¿Qué es lo más importante?",
          "🧳 Empaca la idea principal y deja fuera los detalles.",
          "⚠️ Nunca confundas resumir con opinar ni copiar un detalle llamativo.",
        ],
      },
    },
  ],
};
