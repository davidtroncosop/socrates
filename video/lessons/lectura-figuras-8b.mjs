// Metáfora: El Disfraz y el Megáfono — la metáfora disfraza, la personificación da vida y la hipérbole exagera para emocionar.
export default {
  id: "lectura-figuras-8b",
  title: "Recursos poéticos y figuras literarias",
  grade: "8° Básico",
  beats: [
    {
      say: "Las figuras literarias son recursos del lenguaje figurado que no se leen al pie de la letra, sino que buscan crear imágenes y emociones. Imagina una caja de teatro con un disfraz, vida mágica y un megáfono.",
      visual: { type: "cards", items: [{ icon: "🎭", title: "El Disfraz y el Megáfono", text: "Lenguaje figurado: decir algo de otra forma para sentirlo más" }] },
    },
    {
      say: "La metáfora es un disfraz: presenta una cosa directamente como si fuera otra porque comparten un parecido. Ojo con la trampa clásica: si aparece la palabra «como», es una comparación; la metáfora disfraza directo, sin usar «como».",
      visual: {
        type: "cards",
        items: [
          { icon: "🥸", title: "Metáfora = disfraz directo", text: "«Sus palabras fueron dagas» (SIN la palabra «como»)" },
          { icon: "⚠️", title: "Comparación ≠ Metáfora", text: "«Sus palabras fueron COMO dagas» lleva nexo comparativo" },
        ],
      },
    },
    {
      say: "En «Sus palabras fueron dagas heladas», nadie sacó un cuchillo: las palabras se disfrazan de dagas porque hirieron, y dejaron a todos fríos sin poder responder.",
      visual: {
        type: "passage",
        text: "«Sus palabras fueron {{dagas heladas}} que paralizaron la discusión».",
        notes: [
          { label: "Disfraz", text: "Las palabras se visten de dagas" },
          { label: "Efecto", text: "Hirieron y paralizaron a todos" },
        ],
      },
    },
    {
      say: "La personificación da vida y acciones humanas a objetos, animales o fenómenos de la naturaleza. En «La noche arropó al pueblo», arropar es lo que hace una persona que cuida a alguien, así que la noche parece una madre protectora.",
      visual: {
        type: "passage",
        text: "«La noche {{arropó}} al pueblo con su oscuro abrigo de niebla y silencio».",
        notes: [
          { label: "Acción humana", text: "Arropar: tapar a alguien para cuidarlo" },
          { label: "Personificación", text: "La noche actúa como persona" },
        ],
      },
    },
    {
      say: "La hipérbole es un megáfono gigante: exagera a propósito hasta lo imposible para que se note la emoción. En «Te he advertido un millón de veces», nadie llevó la cuenta: la exageración grita cansancio e insistencia.",
      visual: {
        type: "passage",
        text: "«Te he advertido {{un millón de veces}} que guardes los libros antes de salir».",
        notes: [
          { label: "Megáfono (hipérbole)", text: "Exageración imposible: un millón de veces" },
          { label: "Emoción", text: "Cansancio e insistencia" },
        ],
      },
    },
    {
      say: "Recuerda el disfraz y el megáfono: la metáfora disfraza directo sin usar «como», la personificación da acciones humanas a lo que no es persona, y la hipérbole usa el megáfono para exagerar una emoción.",
      visual: {
        type: "list",
        title: "El Disfraz y el Megáfono",
        items: [
          "🥸 Metáfora: disfraza directo por parecido (⚠️ sin la palabra «como»).",
          "🌙 Personificación: da acciones humanas a lo no humano.",
          "📣 Hipérbole: megáfono que exagera para emocionar.",
        ],
      },
    },
  ],
};
