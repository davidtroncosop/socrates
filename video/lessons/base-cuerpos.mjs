// Metáfora: ¿Rueda o No Rueda? — caras curvas ruedan (cuerpo redondo); todas planas son poliedro.
export default {
  id: "base-cuerpos",
  title: "Cuerpos geométricos",
  grade: "6° Básico",
  beats: [
    {
      say: "Para clasificar cualquier cuerpo en tres dimensiones hazte una sola pregunta: ¿rueda o no rueda? Si todas sus caras son planas, como un cubo o una pirámide, no rueda y es un poliedro.",
      visual: {
        type: "geoproof",
        kind: "solids_3d",
        stage: "classify",
      },
      eq: "Planas = Poliedros  ·  Curvas = Redondos",
    },
    {
      say: "Si tiene alguna cara curva, como el cilindro, el cono o la esfera, puede rodar y se llama cuerpo redondo. Ojo con la trampa: aunque el cilindro y el cono tengan bases planas, basta una sola cara curva para que sean cuerpos redondos, nunca poliedros.",
      visual: {
        type: "cards",
        items: [
          { icon: "📦", title: "Poliedros (NO ruedan)", text: "Cubo, prismas y pirámides · solo caras planas" },
          { icon: "🔵", title: "Redondos (SÍ ruedan)", text: "Cilindro, cono y esfera · tienen caras curvas" },
        ],
      },
      eq: "",
    },
    {
      say: "En un poliedro contamos tres elementos: caras son las paredes planas, aristas son los bordes donde se juntan dos caras, y vértices son las esquinas puntiagudas en rojo.",
      visual: {
        type: "geoproof",
        kind: "solids_3d",
        stage: "parts",
        solid: "prism",
      },
      eq: "Caras · Aristas · Vértices",
    },
    {
      say: "Un truco muy rápido para los vértices: un prisma tiene dos bases iguales, así que sus vértices son el doble de los lados de la base. Una pirámide tiene una base y una sola punta arriba, así que suma uno.",
      visual: {
        type: "lines",
        lines: [
          "Prisma (base de n lados):  vértices = {{2 · n}}   (ej. base 5 → 10)",
          "Pirámide (base de n lados):  vértices = {{n + 1}}   (ej. base 5 → 6)",
          "Fórmula de Euler:  Caras + Vértices − 2 = {{Aristas}}",
        ],
      },
      eq: "Aristas = {{Caras + Vértices − 2}}",
    },
    {
      say: "Recuerda la prueba de si rueda o no rueda: caras planas son poliedros, caras curvas son cuerpos redondos, y con la regla de Euler puedes encontrar las aristas sumando caras más vértices y restando dos.",
      visual: {
        type: "list",
        title: "¿Rueda o No Rueda?",
        items: [
          "📦 Poliedro: todas las caras planas (prismas y pirámides).",
          "🔵 Cuerpo redondo: tiene cara curva y rueda (cilindro, cono, esfera).",
          "💡 Euler: Caras + Vértices − 2 = Aristas.",
          "⚠️ Trampa: cilindro y cono tienen bases planas, pero NO son poliedros.",
        ],
      },
      eq: "",
    },
  ],
};
