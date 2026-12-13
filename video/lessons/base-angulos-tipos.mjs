// Metáfora: Las Manecillas del Reloj — la esquina del cuaderno mide 90°: menos es agudo, más es obtuso, plano es 180°.
export default {
  id: "base-angulos-tipos",
  title: "Ángulos y giros",
  grade: "6° Básico",
  beats: [
    {
      say: "Imagina las dos manecillas de un reloj abriéndose desde cero grados. Tu mejor referencia es la esquina de un cuaderno: un cuarto de vuelta exacta mide noventa grados y se llama ángulo recto.",
      visual: {
        type: "angles",
        kind: "straight",
        a: 90,
        labels: ["90° (recto)", "90°"],
      },
      eq: "1/4 de vuelta = {{90°}} (ángulo recto)",
    },
    {
      say: "Si las manecillas están más cerradas que la esquina del cuaderno, menos de noventa grados, es un ángulo agudo. Si están más abiertas, entre noventa y ciento ochenta grados, es un ángulo obtuso. Ojo con la trampa: la medida de un ángulo depende solo de cuánto se abre, nunca de qué tan largos sean sus lados.",
      visual: {
        type: "angles",
        kind: "straight",
        a: 40,
        labels: ["40° (agudo)", "140° (obtuso)"],
      },
      eq: "Agudo < 90°  ·  90° < Obtuso < 180°",
    },
    {
      say: "Cuando las manecillas quedan completamente estiradas en línea recta, como un libro abierto sobre la mesa, dan media vuelta: ciento ochenta grados, llamado ángulo llano. Y una vuelta entera mide trescientos sesenta grados.",
      visual: {
        type: "sector",
        angle: 180,
        r: "media vuelta",
        label: "180° (llano)",
      },
      eq: "Media vuelta = {{180°}}  ·  Vuelta completa = {{360°}}",
    },
    {
      say: "En el reloj, cada hora equivale a treinta grados, porque trescientos sesenta dividido en doce es treinta. Por ejemplo, a las tres en punto hay tres horas de separación: tres por treinta, noventa grados.",
      visual: {
        type: "lines",
        lines: [
          "Cada hora en el reloj = 360° ÷ 12 = [[30°]]",
          "A las 3:00  →  3 · 30° = {{90°}}",
          "Le falta a 50° para ser recto:  90° − 50° = {{40°}}",
        ],
      },
      eq: "1 hora en el reloj = {{30°}}",
    },
    {
      say: "Recuerda las manecillas del reloj: la esquina del cuaderno mide noventa grados; más cerrado es agudo, más abierto es obtuso, plano es ciento ochenta y la vuelta completa son trescientos sesenta.",
      visual: {
        type: "list",
        title: "Las Manecillas del Reloj",
        items: [
          "📐 Agudo: menos de 90° · Recto: justo 90° · Obtuso: entre 90° y 180°.",
          "📏 Llano (media vuelta): 180° · Vuelta completa: 360°.",
          "🎯 En el reloj, cada hora suma 30° de giro.",
          "⚠️ Trampa: alargar los lados no agranda el ángulo; solo importa su abertura.",
        ],
      },
      eq: "",
    },
  ],
};
