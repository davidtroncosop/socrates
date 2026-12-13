// Reel piloto estilo cinematográfico nocturno + estructura didáctica de 4 pasos (tema #1 más buscado: suma de fracciones con distinto denominador).
export default {
  id: "reel-fracciones-cine",
  title: "Suma de fracciones con distinto denominador",
  grade: "5°–8° Básico",
  beats: [
    {
      say: "¿Todavía te enredas sumando fracciones con distinto denominador? Quédate sesenta segundos, porque hoy te va a quedar facilísimo.",
      visual: {
        type: "hook",
        mood: "night",
        left: ["1", "2"],
        right: ["1", "3"],
        pill: "En 60 segundos · Paso a paso",
      },
    },
    {
      say: "Primero, la regla clave: el número de arriba cuenta cuántos trozos tomas, y el de abajo dice el tamaño de cada trozo. Por eso jamás puedes sumar mitades con tercios directo.",
      visual: {
        type: "barsCompare",
        mood: "dusk",
        a: { n: 1, d: 2, label: "1/2 (trozo grande)" },
        b: { n: 1, d: 3, label: "1/3 (trozo mediano)" },
        pill: "Trozos distintos ≠ sumar directo",
      },
    },
    {
      say: "El truco para igualar los trozos en tres segundos se llama la sonrisa: multiplicas los dos números de abajo, y luego multiplicas cruzado arriba.",
      visual: {
        type: "smileTrick",
        mood: "night",
        a: [1, 2],
        b: [1, 3],
        pill: "Truco de la sonrisa · Abajo × y cruzado",
      },
    },
    {
      say: "Ejemplo uno, súper fácil: un medio más un tercio. Abajo, dos por tres da seis. Arriba, uno por tres es tres, más dos por uno, dos. Tres más dos da cinco: cinco sextos.",
      visual: {
        type: "barMerge",
        mood: "emerald",
        total: 6,
        first: 3,
        second: 2,
        eq: "1/2 + 1/3 = (3 + 2)/6 = 5/6",
        result: ["5", "6"],
        pill: "Ejemplo 1 · Fácil",
      },
    },
    {
      say: "Subamos el nivel con un ejercicio de prueba: dos quintos más un cuarto. Abajo, cinco por cuatro da veinte. Cruzado arriba: dos por cuatro es ocho, más cinco por uno, cinco. Ocho más cinco: trece veinteavos.",
      visual: {
        type: "workedSteps",
        mood: "night",
        a: [2, 5],
        b: [1, 4],
        steps: [
          { label: "Abajo", expr: "5 · 4 = 20", tone: "gold" },
          { label: "Cruzado", expr: "2·4 + 5·1 = 8 + 5", tone: "blue" },
          { label: "Resultado", expr: "13 / 20", tone: "green" },
        ],
        pill: "Ejemplo 2 · Nivel prueba",
      },
    },
    {
      say: "Ahora ojo con la trampa donde cae casi todo el mundo: en un cuarto más tres octavos, jamás sumes uno más tres arriba y cuatro más ocho abajo. Convierte un cuarto en dos octavos y suma directo: cinco octavos.",
      visual: {
        type: "trapCompare",
        mood: "crimson",
        wrong: "1/4 + 3/8  =  4/12",
        wrongNote: "Jamás sumes los de abajo",
        right: "2/8 + 3/8  =  5/8",
        rightNote: "Iguala el tamaño del trozo",
        pill: "⚠️ Ojo con la trampa",
      },
    },
    {
      say: "Ahora te toca a ti: ¿cuánto es un tercio más dos quintos? Déjalo en los comentarios y sigue practicando gratis paso a paso en Socatres.",
      visual: {
        type: "challenge",
        mood: "dusk",
        a: [1, 3],
        b: [2, 5],
        pill: "💬 Comenta tu respuesta",
        url: "socatres.pages.dev",
      },
    },
  ],
};
