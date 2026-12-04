// Metáfora v2 (Otras): ¿rueda o no rueda? Prisma y pirámide giran para contar
// caras, aristas y vértices; cilindro, cono y esfera ruedan: cuerpos redondos.
const prism = (mark) => ({ type: "solid3d", shape: "prism", n: 5, r: 1.4, h: 1.8, mark, spin: 0.6 });
const pyramid = (mark) => ({ type: "solid3d", shape: "pyramid", n: 4, r: 1.5, h: 2.2, mark, spin: 0.6 });

export default {
  id: "base-cuerpos",
  title: "Cuerpos geométricos",
  grade: "6° Básico",
  beats: [
    { say: "Un cuerpo geométrico tiene caras, aristas y vértices. Mira este prisma de base pentagonal.", visual: prism(null), eq: "" },
    { say: "Las caras son las superficies planas: dos bases y cinco caras a los lados. Siete caras.", visual: prism("faces"), eq: "2 + 5 = {{7}} caras" },
    { say: "Las aristas son los bordes, donde se juntan dos caras: cinco arriba, cinco abajo y cinco de pie. Quince aristas.", visual: prism("edges"), eq: "5 + 5 + 5 = {{15}} aristas" },
    { say: "Los vértices son las esquinas: cinco arriba y cinco abajo. Diez vértices.", visual: prism("vertices"), eq: "5 + 5 = {{10}} vértices" },
    { say: "Una pirámide tiene una sola base y una punta. Esta, de base cuadrada, tiene cinco caras.", visual: pyramid("faces"), eq: "1 + 4 = {{5}} caras" },
    { say: "Sus aristas: cuatro en la base y cuatro que suben a la punta. Ocho aristas.", visual: pyramid("edges"), eq: "4 + 4 = {{8}} aristas" },
    { say: "Y sus vértices: los cuatro de la base, más la punta. Cinco.", visual: pyramid("vertices"), eq: "4 + 1 = {{5}} vértices" },
    { say: "Y ahora una pregunta: ¿rueda o no rueda? El cilindro tiene una cara curva: si lo empujas, rueda.", visual: { type: "solid3d", shape: "cylinder", r: 1.1, h: 2.2, spin: 1.2, color: "amber" }, eq: "Cara curva: {{rueda}}" },
    { say: "El cono y la esfera también ruedan: son cuerpos redondos. Los prismas y las pirámides, con todas sus caras planas, se quedan quietos: son poliedros.", visual: { type: "solid3d", shape: "sphere", r: 1.3, spin: 1.2, color: "green" }, eq: "Todas planas: {{poliedro}}" },
    {
      say: "Recuerda: caras son las superficies, aristas los bordes y vértices las esquinas. El prisma tiene dos bases; la pirámide, una base y una punta.",
      visual: { type: "list", title: "Cuerpos", items: ["🟦 Caras: superficies planas", "📏 Aristas: bordes · 🔴 Vértices: esquinas", "📦 Prisma: 2 bases · 🔺 Pirámide: 1 base + punta"] },
      eq: "",
    },
    {
      // Cierre: la metáfora v2 y su frase gancho (auditoría v2, Catalogo_Metaforas_190).
      say: "Si tiene alguna cara curva, rueda: es cuerpo redondo. Si todas sus caras son planas, es poliedro.",
      visual: { type: "cards", items: [{ icon: "⚽", title: "¿Rueda o No Rueda?", text: "Si tiene alguna cara curva, rueda: es cuerpo redondo. Si todas sus caras son planas, es poliedro." }] },
      eq: "",
    },
  ],
};
