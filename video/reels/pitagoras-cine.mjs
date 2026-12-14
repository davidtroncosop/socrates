// Reel Top 10 #9: Teorema de Pitágoras (estilo nocturno + 3 ejemplos + trampa del cateto restando + reto final).
export default {
  id: "reel-pitagoras-cine",
  title: "Teorema de Pitágoras sin errores",
  grade: "8° Básico",
  beats: [
    {
      say: "¿Cuándo se suma y cuándo se resta en el teorema de Pitágoras? En sesenta segundos te queda grabado para siempre.",
      visual: {
        type: "heroEq",
        mood: "night",
        eyebrow: "Teorema de Pitágoras",
        expr: "a² + b² = {{c²}}",
        sub: "¿Sumar o restar? Aquí está la clave",
        pill: "Solo en triángulos rectángulos",
      },
    },
    {
      say: "Pitágoras solo funciona en triángulos con un ángulo recto de noventa grados. Los dos lados que forman la esquina recta son los catetos, y el lado más largo al frente es la hipotenusa.",
      visual: {
        type: "triangleNight",
        mood: "dusk",
        eq: "Cateto² + Cateto² = Hipotenusa²",
        a: "cateto a",
        b: "cateto b",
        c: "hipotenusa c",
        pill: "Hipotenusa = lado más largo",
      },
    },
    {
      say: "Ejemplo uno, buscando la hipotenusa: catetos tres y cuatro. Como buscas el lado más largo, SUMAS los cuadrados: nueve más dieciséis da veinticinco, y su raíz cuadrada es cinco.",
      visual: {
        type: "stepsCard",
        mood: "emerald",
        title: "Catetos 3 y 4 → ¿Hipotenusa?",
        steps: [
          { label: "1. Eleva", expr: "3² + 4² = 9 + 16", tone: "blue" },
          { label: "2. Suma", expr: "c² = [[25]]", tone: "gold" },
          { label: "3. Raíz", expr: "c = √25 = {{5}}", tone: "green" },
        ],
        pill: "Ejemplo 1 · Buscar hipotenusa = SUMAR",
      },
    },
    {
      say: "Ahora ojo con la trampa donde cae el ochenta por ciento: si ya te dan la hipotenusa trece y un cateto cinco, estás buscando el otro cateto, más chico. Entonces RESTAS los cuadrados: ciento sesenta y nueve menos veinticinco da ciento cuarenta y cuatro, raíz doce.",
      visual: {
        type: "trapBox",
        mood: "crimson",
        wrongNote: "Si buscas un cateto, JAMÁS sumes",
        wrong: "13² + 5² = 194",
        rightNote: "Cateto faltante = hipotenusa² − cateto²",
        right: "√(13² − 5²) = √144 = {{12}}",
        pill: "⚠️ Buscar cateto = RESTAR",
      },
    },
    {
      say: "Y nunca olvides el último paso: después de sumar o restar los cuadrados, SIEMPRE saca la raíz cuadrada, porque la fórmula te entrega el lado al cuadrado.",
      visual: {
        type: "stepsCard",
        mood: "night",
        title: "Regla rápida de prueba",
        steps: [
          { label: "Falta hipotenusa", expr: "Suma cuadrados → saca √", tone: "green" },
          { label: "Falta cateto", expr: "Resta cuadrados → saca √", tone: "gold" },
        ],
        pill: "Nunca olvides sacar la raíz al final",
      },
    },
    {
      say: "Tu turno: si los dos catetos miden seis y ocho centímetros, ¿cuánto mide la hipotenusa? Déjalo en los comentarios y sigue practicando gratis en Socatres.",
      visual: {
        type: "challengeBox",
        mood: "dusk",
        expr: "a = 6,   b = 8   →   c = ?",
        sub: "Suma cuadrados y saca raíz",
        pill: "💬 Comenta tu respuesta",
      },
    },
  ],
};
