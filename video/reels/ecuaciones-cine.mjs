// Reel Top 10 #2: Ecuaciones de primer grado (estilo nocturno + 3 ejemplos + reto final).
export default {
  id: "reel-ecuaciones-cine",
  title: "Ecuaciones de primer grado",
  grade: "7°–8° Básico",
  beats: [
    {
      say: "¿Te enredas despejando la equis? Quédate sesenta segundos y vas a ver que una ecuación es tan simple como una balanza.",
      visual: {
        type: "heroEq",
        mood: "night",
        eyebrow: "Ecuaciones en 60 segundos",
        expr: "2x + 5 = 19",
        sub: "¿Cuánto vale [[x]]?",
        pill: "El truco de la balanza",
      },
    },
    {
      say: "Una ecuación es una balanza en equilibrio: el signo igual está justo al medio. Para no perder el equilibrio, todo lo que hagas en un platillo debes hacerlo exacto en el otro.",
      visual: {
        type: "balanceNight",
        mood: "dusk",
        eq: "2x + 5 = 19",
        left: "2x + 5",
        right: "19",
        note: "Lo que haces a la izquierda, hazlo a la derecha",
        pill: "Regla de oro · Equilibrio",
      },
    },
    {
      say: "Ejemplo uno, súper fácil: equis más siete igual quince. Queremos dejar la equis sola, así que restamos siete a ambos lados. Quince menos siete da ocho: equis vale ocho.",
      visual: {
        type: "stepsCard",
        mood: "emerald",
        title: "x + 7 = 15",
        steps: [
          { label: "Resta 7", expr: "x = 15 [[− 7]]", tone: "gold" },
          { label: "Resultado", expr: "x = {{8}}", tone: "green" },
          { label: "Comprueba", expr: "8 + 7 = 15 ✓", tone: "blue" },
        ],
        pill: "Ejemplo 1 · Fácil",
      },
    },
    {
      say: "Ejemplo dos, nivel prueba: dos equis más cinco igual diecinueve. Primero quita lo que suma: resta cinco y queda dos equis igual catorce. Luego divide por dos: equis vale siete.",
      visual: {
        type: "stepsCard",
        mood: "night",
        title: "2x + 5 = 19",
        steps: [
          { label: "Paso 1", expr: "2x = 19 [[− 5]] = 14", tone: "gold" },
          { label: "Paso 2", expr: "x = 14/2", tone: "blue" },
          { label: "Resultado", expr: "x = {{7}}", tone: "green" },
        ],
        pill: "Ejemplo 2 · Nivel prueba",
      },
    },
    {
      say: "Ojo con la trampa más común: en equis menos seis igual diez, el seis está restando, así que pasa sumando, nunca restando. Diez más seis da dieciséis, jamás cuatro.",
      visual: {
        type: "trapBox",
        mood: "crimson",
        wrongNote: "No olvides invertir la operación",
        wrong: "x − 6 = 10  →  x = 4",
        rightNote: "Si resta, pasa sumando",
        right: "x = 10 + 6 = {{16}}",
        pill: "⚠️ Ojo con el signo al despejar",
      },
    },
    {
      say: "Ahora te toca a ti: si tres equis menos cuatro es igual a diecisiete, ¿cuánto vale equis? Déjalo en los comentarios y sigue practicando gratis en Socatres.",
      visual: {
        type: "challengeBox",
        mood: "dusk",
        expr: "3x − 4 = 17",
        sub: "¿Cuánto vale [[x]]?",
        pill: "💬 Comenta tu respuesta",
      },
    },
  ],
};
