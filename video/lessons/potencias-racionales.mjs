// Metáfora (3D): un cubo cortado por la mitad en cada lado: el cubito de la
// esquina es (1/2)³ = 1/8. Las propiedades de las potencias siguen valiendo.
export default {
  id: "potencias-racionales",
  title: "Potencias de base racional",
  grade: "1° Medio",
  beats: [
    { say: "Un cubo de lado uno. Si cortamos cada lado por la mitad, ¿qué parte del cubo es el cubito de la esquina?", visual: { type: "solid3d", shape: "cubes", cubes: { w: 2, d: 2, h: 2, hl: 1 } }, eq: "(1/2)³ = ?" },
    { say: "Un medio, por un medio, por un medio: un octavo. Hay ocho cubitos iguales. Se eleva el numerador y el denominador.", eq: "(1/2)³ = 1³/2³ = {{1/8}}" },
    { say: "Con la misma base, al multiplicar se suman los exponentes.", visual: { type: "lines", lines: ["(2/3)² · (2/3)³", "= (2/3)²⁺³ = {{(2/3)⁵}}"] }, eq: "" },
    { say: "En una potencia de una potencia, los exponentes se multiplican.", visual: { type: "lines", lines: ["((1/3)²)³", "= (1/3)²·³ = {{(1/3)⁶}}"] } },
    { say: "Un exponente negativo hace que la fracción dé una voltereta: dos tercios a la menos dos es tres medios al cuadrado, nueve cuartos.", visual: { type: "lines", lines: ["(2/3)⁻²", "= (3/2)²", "= {{9/4}}"] } },
    { say: "Y cualquier potencia con exponente cero vale uno.", visual: { type: "lines", lines: ["(5/7)⁰ = {{1}}"] } },
    {
      say: "Recuerda: eleva numerador y denominador; misma base, suma exponentes; potencia de potencia, multiplícalos; y el exponente negativo da vuelta la fracción.",
      visual: { type: "list", title: "Potencias de fracciones", items: ["🔺 (a/b)ⁿ = aⁿ/bⁿ", "➕ Misma base: se suman · ✖️ Potencia de potencia: se multiplican", "🔄 Exponente negativo: da vuelta la fracción"] },
    },
    {
      // Cierre: la metáfora v2 y su frase gancho (auditoría v2, Catalogo_Metaforas_190).
      say: "El exponente negativo da vuelta la fracción: dos tercios a la menos dos es tres medios al cuadrado, nueve cuartos.",
      caption: "El exponente negativo da vuelta la fracción: (2/3)⁻² = (3/2)² = 9/4.",
      visual: { type: "cards", items: [{ icon: "🛗", title: "La Fracción que se da Vuelta", text: "El exponente negativo da vuelta la fracción: (2/3)⁻² = (3/2)² = 9/4." }] },
      eq: "",
    },
  ],
};
