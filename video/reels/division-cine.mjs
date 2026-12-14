// Reel Top 10 #7: División larga paso a paso (estilo nocturno + truco del cero al cociente + reto final).
export default {
  id: "reel-division-cine",
  title: "División larga sin miedo",
  grade: "5°–6° Básico",
  beats: [
    {
      say: "¿Te enredas con la división larga o siempre se te olvida el cero en el resultado? En sesenta segundos te va a quedar súper claro.",
      visual: {
        type: "heroEq",
        mood: "night",
        eyebrow: "División larga paso a paso",
        expr: "738 ÷ 3 = ?",
        sub: "Sin miedo al resto ni al [[0]]",
        pill: "Divide cifra por cifra",
      },
    },
    {
      say: "Dividir es repartir en partes iguales empezando por la cifra más grande, de izquierda a derecha, repitiendo siempre tres pasos: cabe, multiplica y resta.",
      visual: {
        type: "stepsCard",
        mood: "dusk",
        title: "El ciclo de 3 pasos",
        steps: [
          { label: "1. Cabe", expr: "¿Cuántas veces cabe?", tone: "gold" },
          { label: "2. Multiplica", expr: "Multiplica y anota debajo", tone: "blue" },
          { label: "3. Resta y baja", expr: "Resta y baja la cifra siguiente", tone: "green" },
        ],
        pill: "Cabe · Multiplica · Resta y baja",
      },
    },
    {
      say: "Ejemplo uno: setecientos treinta y ocho dividido en tres. El tres en el siete cabe dos veces y sobra uno. Baja el tres: el tres en el trece cabe cuatro y sobra uno. Baja el ocho: el tres en dieciocho cabe seis exacto. Resultado: doscientos cuarenta y seis.",
      visual: {
        type: "stepsCard",
        mood: "emerald",
        title: "738 ÷ 3",
        steps: [
          { label: "7 ÷ 3", expr: "Cabe [[2]], sobra 1", tone: "blue" },
          { label: "13 ÷ 3", expr: "Cabe [[4]], sobra 1", tone: "gold" },
          { label: "18 ÷ 3", expr: "Cabe [[6]], sobra 0  →  {{246}}", tone: "green" },
        ],
        pill: "Ejemplo 1 · Exacta",
      },
    },
    {
      say: "Ahora ojo con la trampa donde cae casi todo el curso: seiscientos dieciocho dividido en seis. El seis en el seis cabe uno. Bajas el uno: ¡no cabe! Antes de bajar el ocho, anota cero en el cociente. Recién ahí dieciocho en seis da tres: ciento tres, nunca trece.",
      visual: {
        type: "trapBox",
        mood: "crimson",
        wrongNote: "Si bajas una cifra y no cabe, NO la saltes",
        wrong: "618 ÷ 6 = 13",
        rightNote: "Anota 0 al cociente antes de bajar otra",
        right: "618 ÷ 6 = {{103}}",
        pill: "⚠️ Regla del cero guardalugar",
      },
    },
    {
      say: "Un truco para revisar en dos segundos: multiplica tu resultado por el divisor. Ciento tres por seis da seiscientos dieciocho exacto. Si calza, tienes un siete asegurado.",
      visual: {
        type: "stepsCard",
        mood: "night",
        title: "Comprobación rápida",
        steps: [
          { label: "Multiplica", expr: "103 × 6 = {{618}} ✓", tone: "green" },
          { label: "Falla si era 13", expr: "13 × 6 = 78 ✗", tone: "red" },
        ],
        pill: "Siempre comprueba multiplicando",
      },
    },
    {
      say: "Tu turno: ¿cuánto es cuatrocientos doce dividido en cuatro? Cuidado con el cero. Déjalo en los comentarios y sigue practicando gratis en Socatres.",
      visual: {
        type: "challengeBox",
        mood: "dusk",
        expr: "412 ÷ 4 = ?",
        sub: "⚠️ Ojo con la cifra del medio",
        pill: "💬 Comenta tu respuesta",
      },
    },
  ],
};
