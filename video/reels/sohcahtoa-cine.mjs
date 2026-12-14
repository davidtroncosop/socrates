// Reel Top 10 #10: Seno, coseno y tangente · SOH-CAH-TOA (estilo nocturno + triángulo luminoso + reto final).
export default {
  id: "reel-sohcahtoa-cine",
  title: "Seno, coseno y tangente · SOH-CAH-TOA",
  grade: "2° Medio",
  beats: [
    {
      say: "¿Siempre te confundes cuál lado va arriba en seno, coseno y tangente? Con la palabra SOH CAH TOA te lo aprendes en sesenta segundos.",
      visual: {
        type: "heroEq",
        mood: "night",
        eyebrow: "Trigonometría en 60 segundos",
        expr: "SOH · CAH · TOA",
        sub: "Seno · Coseno · Tangente sin enredos",
        pill: "La sigla que salva pruebas",
      },
    },
    {
      say: "Primero párate en tu ángulo alfa dentro del triángulo rectángulo. El lado más largo siempre es la hipotenusa; el lado que está al frente es el opuesto; y el que toca tu ángulo es el adyacente.",
      visual: {
        type: "triangleNight",
        mood: "dusk",
        eq: "Nombra los lados desde TU ángulo α",
        a: "Opuesto (3)",
        b: "Adyacente (4)",
        c: "Hipotenusa (5)",
        angleLabel: "α",
        pill: "Opuesto = al frente · Adyacente = al lado",
      },
    },
    {
      say: "Ahora lee SOH CAH TOA como tres fracciones: Seno es Opuesto sobre Hipotenusa, Coseno es Adyacente sobre Hipotenusa, y Tangente es Opuesto sobre Adyacente.",
      visual: {
        type: "stepsCard",
        mood: "emerald",
        title: "SOH · CAH · TOA",
        steps: [
          { label: "SOH", expr: "sen α = Op/Hip", tone: "blue" },
          { label: "CAH", expr: "cos α = Ady/Hip", tone: "gold" },
          { label: "TOA", expr: "tan α = Op/Ady", tone: "green" },
        ],
        pill: "Tres fracciones que nunca fallan",
      },
    },
    {
      say: "Apliquémoslo en el triángulo tres, cuatro, cinco: seno de alfa es tres quintos, coseno de alfa es cuatro quintos, y tangente de alfa es tres cuartos.",
      visual: {
        type: "stepsCard",
        mood: "night",
        title: "Triángulo 3 · 4 · 5",
        steps: [
          { label: "Seno", expr: "sen α = 3/5 = {{0,6}}", tone: "blue" },
          { label: "Coseno", expr: "cos α = 4/5 = {{0,8}}", tone: "gold" },
          { label: "Tangente", expr: "tan α = 3/4 = {{0,75}}", tone: "green" },
        ],
        pill: "Ejemplo 1 · Directo",
      },
    },
    {
      say: "Ojo con la trampa clásica: la hipotenusa nunca cambia, pero si cambias al otro ángulo agudo de arriba, el opuesto y el adyacente se intercambian de lugar.",
      visual: {
        type: "trapBox",
        mood: "crimson",
        wrongNote: "Opuesto NO siempre es el lado vertical",
        wrong: "Opuesto = siempre a la izquierda",
        rightNote: "Mira SIEMPRE desde el ángulo pedido",
        right: "Opuesto = el lado que está AL FRENTE",
        pill: "⚠️ Ubícate primero en tu ángulo",
      },
    },
    {
      say: "Tu turno: en un triángulo rectángulo con opuesto seis y hipotenusa diez, ¿cuánto vale el seno de alfa? Déjalo en los comentarios y sigue practicando en Socatres.",
      visual: {
        type: "challengeBox",
        mood: "dusk",
        expr: "Op = 6,   Hip = 10",
        sub: "¿Cuánto vale sen α = Op/Hip?",
        pill: "💬 Comenta tu respuesta",
      },
    },
  ],
};
