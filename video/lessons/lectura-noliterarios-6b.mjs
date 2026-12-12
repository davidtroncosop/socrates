// Metáfora: El Carnet de la Fuente — antes de creer, pide carnet: quién escribe, qué busca y con qué pruebas.
export default {
  id: "lectura-noliterarios-6b",
  title: "Evaluar textos no literarios y fuentes",
  grade: "6° Básico",
  beats: [
    {
      say: "Evaluar una fuente significa comprobar si un texto no literario merece tu confianza. Antes de creer lo que lees, usa el truco del carnet de la fuente y haz tres preguntas: ¿quién firma?, ¿con qué pruebas?, y ¿qué gana con que le creas?",
      visual: { type: "cards", items: [{ icon: "🪪", title: "El Carnet de la Fuente", text: "1. ¿Quién firma? · 2. ¿Qué pruebas trae? · 3. ¿Qué busca?" }] },
    },
    {
      say: "Este informe sobre higiene bucal está firmado por la Sociedad de Odontología y cita tres investigaciones universitarias. Muestra su carnet y sus pruebas: es una fuente confiable.",
      visual: {
        type: "passage",
        text: "Un informe sobre higiene bucal está [[firmado por la Sociedad de Odontología]] y [[cita tres investigaciones universitarias]] con datos de pacientes.",
        notes: [
          { label: "¿Quién?", text: "Especialistas que se identifican" },
          { label: "¿Pruebas?", text: "Investigaciones citadas" },
        ],
      },
    },
    {
      say: "En cambio, este sitio es anónimo, no cita estudios y promete curar cualquier infección con manzanas. Ojo con la trampa de las curas milagrosas: sin autor identificable ni pruebas verificables, la fuente no es confiable.",
      visual: {
        type: "passage",
        text: "Un sitio web [[anónimo]] asegura: «Comer tres manzanas ácidas cada mañana {{cura cualquier infección}}», [[sin citar médicos ni estudios]].",
        notes: [
          { label: "¿Quién?", text: "Nadie se identifica" },
          { label: "Alerta", text: "Promesa exagerada sin pruebas" },
        ],
      },
    },
    {
      say: "Revisa siempre el propósito del texto: ¿quiere informar datos, convencerte de una postura o venderte un producto? Cuidado con la trampa de la publicidad disfrazada: un aviso comercial puede parecer noticia, pero su meta es que compres.",
      visual: {
        type: "cards",
        items: [
          { icon: "📢", title: "Informar", text: "Entregar datos verificables" },
          { icon: "🗳️", title: "Convencer", text: "Defender una opinión" },
          { icon: "🛒", title: "Vender", text: "Lograr que compres algo" },
        ],
      },
    },
    {
      say: "Este afiche lo firma la municipalidad y su propósito es invitar a plantar árboles nativos. No vende nada ni esconde al emisor: convoca a la comunidad.",
      visual: {
        type: "passage",
        label: "Afiche comunal",
        text: "«El sábado a las 10:00 sembraremos 50 árboles nativos en el Parque El Roble. {{Trae pala y guantes para sumarte al voluntariado}}».",
        notes: [
          { label: "Emisor", text: "La municipalidad" },
          { label: "Propósito", text: "Invitar a participar en el voluntariado" },
        ],
      },
    },
    {
      say: "Recuerda el carnet de la fuente: antes de creer o compartir un texto, revisa quién lo firma, qué pruebas reales entrega y qué propósito busca, sin caer en promesas milagrosas ni publicidad disfrazada.",
      visual: {
        type: "list",
        title: "El Carnet de la Fuente",
        items: [
          "🪪 ¿Quién escribe y se hace responsable?",
          "🔬 ¿Con qué pruebas o estudios lo respalda?",
          "🎯 ¿Busca informar, convencer o vender?",
          "⚠️ Desconfía de sitios anónimos y promesas milagrosas.",
        ],
      },
    },
  ],
};
