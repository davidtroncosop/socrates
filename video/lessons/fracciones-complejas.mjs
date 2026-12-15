// Metáfora: El Sándwich de Fracciones — resuelve arriba, resuelve abajo y multiplica extremos arriba y medios abajo.
export default {
  id: "fracciones-complejas",
  title: "Fracciones complejas",
  grade: "8° Básico",
  beats: [
    {
      say: "Una fracción compleja es una fracción que lleva fracciones en su numerador, en su denominador o en ambos pisos. Aunque parezca una torre intimidante, no es nada nuevo: la raya larga del medio solo significa división.",
      visual: {
        type: "cards",
        items: [
          { icon: "🥪", title: "El Sándwich", text: "Una fracción arriba ÷ una fracción abajo" },
          { icon: "➗", title: "La raya larga", text: "Significa dividir el piso de arriba por el de abajo" },
        ],
      },
      eq: "(2/3) ÷ (1/6)",
    },
    {
      say: "Mira el truco del sándwich, también llamado ley de la oreja: cuando tienes una sola fracción arriba y otra abajo, como dos tercios partido por un sexto, multiplicas los dos extremos —los panes de afuera, dos por seis— y los pones arriba; y multiplicas los dos medios —el relleno, tres por uno— y los pones abajo.",
      visual: {
        type: "machine",
        input: "(2/3) ÷ (1/6)",
        ops: [
          { tag: "extremos", name: "2 · 6 = 12", out: "arriba" },
          { tag: "medios", name: "3 · 1 = 3", out: "abajo" },
          { tag: "simplifica", name: "12/3", out: "4" },
        ],
        label: "Sándwich: extremos arriba, medios abajo",
      },
      eq: "(2/3) ÷ (1/6) = 12/3 = {{4}}",
    },
    {
      say: "¿Y qué pasa si arriba o abajo hay una suma o resta, como un medio más un cuarto, todo partido por tres octavos? Nunca apliques el sándwich antes de juntar cada piso en una sola fracción.",
      visual: {
        type: "lines",
        lines: [
          "Arriba: 1/2 + 1/4 = 2/4 + 1/4 = {{3/4}}",
          "Abajo: ya es una sola fracción → {{3/8}}",
          "Sándwich: (3 · 8) / (4 · 3) = 24/12 = {{2}}",
        ],
      },
      eq: "(3/4) ÷ (3/8) = {{2}}",
    },
    {
      say: "Cuidado con dos trampas clásicas: primera, si hay un número entero solo, como siete, siempre ponle un uno invisible abajo para ver quiénes son los extremos y los medios; segunda, nunca pongas los medios arriba, porque invertirías todo el resultado.",
      visual: {
        type: "cards",
        items: [
          { icon: "⚠️", title: "Entero con 1 abajo", text: "7 ÷ (1/2) = (7/1) ÷ (1/2) = 14/1 = 14" },
          { icon: "🎯", title: "Orden sagrado", text: "Extremos arriba · Medios abajo" },
        ],
      },
      eq: "(7/1) ÷ (1/2) = {{14}}",
    },
    {
      say: "Recuerda el sándwich de fracciones: reduce primero el piso de arriba y el de abajo a una sola fracción, completa cualquier entero sobre uno, multiplica extremos arriba y medios abajo, y simplifica.",
      visual: {
        type: "list",
        title: "El Sándwich de Fracciones",
        items: [
          "1️⃣ Deja una sola fracción arriba y otra abajo.",
          "🧱 Si hay un número entero, escríbelo sobre 1.",
          "🥪 Multiplica extremos arriba y medios abajo.",
          "✨ Simplifica la fracción final.",
        ],
      },
      eq: "",
    },
  ],
};
