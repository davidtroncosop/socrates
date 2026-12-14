// Reel Top 10 #3: Jerarquía de operaciones / PAPOMUDAS (estilo nocturno + 3 ejemplos + reto final).
export default {
  id: "reel-papomudas-cine",
  title: "Jerarquía de operaciones · PAPOMUDAS",
  grade: "5°–8° Básico",
  beats: [
    {
      say: "¿Cuánto es tres más cuatro por dos: once o catorce? La mitad de internet falla esta pregunta por olvidar una sola palabra mágica.",
      visual: {
        type: "heroEq",
        mood: "night",
        eyebrow: "Reto viral de matemática",
        expr: "3 + 4 × 2 = ?",
        sub: "¿Da [[11]] o da [[14]]?",
        pill: "Solo una respuesta es correcta",
      },
    },
    {
      say: "Guarda la palabra PAPOMUDAS: primero Paréntesis, segundo Potencias, tercero Multiplicación y División, y al final Adición y Sustracción.",
      visual: {
        type: "stepsCard",
        mood: "dusk",
        title: "PAPOMUDAS",
        steps: [
          { label: "1. Pa", expr: "Paréntesis ( )", tone: "gold" },
          { label: "2. Po", expr: "Potencias x²", tone: "blue" },
          { label: "3. MuDi", expr: "× y ÷ (de izq. a der.)", tone: "green" },
          { label: "4. AS", expr: "+ y − (al final)", tone: "red" },
        ],
        pill: "El orden que nunca falla",
      },
    },
    {
      say: "Volvamos al reto: tres más cuatro por dos. Según PAPOMUDAS, primero multiplicamos cuatro por dos igual ocho, y recién después sumamos tres: once.",
      visual: {
        type: "stepsCard",
        mood: "emerald",
        title: "3 + 4 × 2",
        steps: [
          { label: "1. Multiplica", expr: "4 × 2 = [[8]]", tone: "gold" },
          { label: "2. Suma", expr: "3 + 8 = {{11}}", tone: "green" },
        ],
        pill: "Ejemplo 1 · Fácil",
      },
    },
    {
      say: "Ejemplo dos, nivel prueba: veinte menos doce dividido en cuatro. Primero la división: doce dividido en cuatro es tres. Luego veinte menos tres: diecisiete.",
      visual: {
        type: "stepsCard",
        mood: "night",
        title: "20 − 12 ÷ 4",
        steps: [
          { label: "1. Divide", expr: "12 ÷ 4 = [[3]]", tone: "blue" },
          { label: "2. Resta", expr: "20 − 3 = {{17}}", tone: "green" },
        ],
        pill: "Ejemplo 2 · Nivel prueba",
      },
    },
    {
      say: "Cuidado con la trampa del final: en dieciocho menos diez más cuatro, la resta y la suma empatan, así que se resuelven de izquierda a derecha. Dieciocho menos diez es ocho, más cuatro da doce, nunca cuatro.",
      visual: {
        type: "trapBox",
        mood: "crimson",
        wrongNote: "No sumes primero por la derecha",
        wrong: "18 − (10 + 4) = 4",
        rightNote: "Mismo nivel = izquierda a derecha",
        right: "18 − 10 + 4 = 8 + 4 = {{12}}",
        pill: "⚠️ Ojo con la izquierda a derecha",
      },
    },
    {
      say: "Tu turno: ¿cuánto da cinco más tres por cuatro menos dos? Escribe tu respuesta en los comentarios y practica más en Socatres.",
      visual: {
        type: "challengeBox",
        mood: "dusk",
        expr: "5 + 3 × 4 − 2 = ?",
        sub: "Aplica PAPOMUDAS",
        pill: "💬 Comenta tu respuesta",
      },
    },
  ],
};
