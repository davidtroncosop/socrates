// Reel Top 10 #6: Regla de tres simple (estilo nocturno + cruzado y divide + trampa inversa + reto final).
export default {
  id: "reel-regla3-cine",
  title: "Regla de tres simple",
  grade: "7°–8° Básico",
  beats: [
    {
      say: "Si tres cuadernos cuestan seis mil pesos, ¿cuánto cuestan siete? En sesenta segundos vas a dominar la regla de tres sin dudar jamás.",
      visual: {
        type: "heroEq",
        mood: "night",
        eyebrow: "Regla de tres en 60 segundos",
        expr: "3 cuadernos → $6.000",
        sub: "7 cuadernos → [[$ ?]]",
        pill: "Cruzado y divide",
      },
    },
    {
      say: "La regla de tres directa sirve cuando dos cantidades crecen al mismo ritmo. Ordena en dos columnas iguales: cuadernos debajo de cuadernos, pesos debajo de pesos.",
      visual: {
        type: "stepsCard",
        mood: "dusk",
        title: "Paso 1 · Ordena las columnas",
        steps: [
          { label: "Dato conocido", expr: "3 cuadernos  →  $6.000", tone: "blue" },
          { label: "Pregunta", expr: "7 cuadernos  →  [[x]]", tone: "gold" },
        ],
        pill: "Siempre mismas unidades en columna",
      },
    },
    {
      say: "Truco infalible: multiplica en diagonal los dos números que sí se cruzan y divide por el que queda frente a la equis. Siete por seis mil da cuarenta y dos mil; dividido en tres: catorce mil pesos.",
      visual: {
        type: "stepsCard",
        mood: "emerald",
        title: "Multiplica cruzado y divide",
        steps: [
          { label: "1. Cruzado", expr: "7 × 6.000 = [[42.000]]", tone: "gold" },
          { label: "2. Divide", expr: "42.000/3 = {{$14.000}}", tone: "green" },
        ],
        pill: "Ejemplo 1 · Directa",
      },
    },
    {
      say: "También puedes comprobar buscando el valor de uno: seis mil dividido en tres es dos mil por cuaderno, y siete por dos mil da catorce mil exactos.",
      visual: {
        type: "stepsCard",
        mood: "night",
        title: "Atajo mental · Valor de 1",
        steps: [
          { label: "1 cuaderno", expr: "6.000/3 = $2.000", tone: "blue" },
          { label: "7 cuadernos", expr: "7 × 2.000 = {{$14.000}}", tone: "green" },
        ],
        pill: "Ejemplo 2 · Comprobación rápida",
      },
    },
    {
      say: "Ojo con la trampa gigante: si dos pintores demoran seis horas, cuatro pintores NO demoran doce horas, demoran la mitad, tres horas. Cuando uno sube y el otro baja, es proporción inversa: multiplica en línea recta.",
      visual: {
        type: "trapBox",
        mood: "crimson",
        wrongNote: "Más pintores NO demoran más tiempo",
        wrong: "4 pintores → 12 horas",
        rightNote: "Inversa: multiplica recto y divide",
        right: "(2 × 6)/4 = {{3 horas}}",
        pill: "⚠️ Revisa si sube-sube o sube-baja",
      },
    },
    {
      say: "Tu turno: si cuatro litros de pintura cubren veinte metros cuadrados, ¿cuánto cubren siete litros? Déjalo en los comentarios y practica gratis en Socatres.",
      visual: {
        type: "challengeBox",
        mood: "dusk",
        expr: "4 L → 20 m²",
        sub: "7 L → [[? m²]]",
        pill: "💬 Comenta tu respuesta",
      },
    },
  ],
};
