// Metáfora: El Idioma Común — no mezcles idiomas: pasa todo a fracción o decimal antes de operar.
export default {
  id: "racionales-operatoria",
  title: "Operaciones con números racionales",
  grade: "1° Medio",
  beats: [
    {
      say: "Imagina una receta que te pide medio kilo en decimal, cero coma cinco, y además un cuarto de kilo en fracción. Antes de sumar, pon todo en el idioma común: no mezcles decimales con fracciones.",
      visual: { type: "lines", lines: ["0,5 + 1/4", "0,5 = [[1/2]]"] },
    },
    {
      say: "Como cero coma cinco es un medio, y un medio son dos cuartos, ahora ambos hablan en cuartos: dos cuartos más un cuarto dan tres cuartos.",
      visual: { type: "bar", total: "1 entero", parts: 4, filled: 3, partLabel: "1/4", caption: "2/4 + 1/4 = 3/4" },
      eq: "0,5 + 1/4 = 3/4",
    },
    {
      say: "Ya en el mismo idioma, respeta siempre el orden de las operaciones, PAPOMUDAS. En un medio más un tercio por tres medios, primero multiplicas y recién después sumas: da uno.",
      visual: { type: "lines", lines: ["1/2 + [[1/3 · 3/2]]", "= 1/2 + 1/2", "= {{1}}"] },
      eq: "",
    },
    {
      say: "Si aparecen potencias, van antes que la multiplicación. Un medio al cuadrado es un medio por un medio, un cuarto; y un cuarto de ocho es dos.",
      visual: { type: "lines", lines: ["(1/2)² · 8", "= 1/4 · 8", "= {{2}}"] },
    },
    {
      say: "Ojo con la trampa clásica: elevar al cuadrado no es multiplicar por dos. Un medio al cuadrado es un cuarto, nunca uno.",
      visual: { type: "cards", items: [{ icon: "⚠️", title: "(1/2)² no es 1", text: "Es 1/2 · 1/2 = 1/4" }] },
    },
    {
      say: "Recuerda el idioma común: no mezcles idiomas; pasa todo a fracción o todo a decimal antes de operar, respeta PAPOMUDAS y cuida las potencias.",
      visual: {
        type: "list",
        title: "El Idioma Común",
        items: ["🔁 No mezcles idiomas: pasa todo a fracción o todo a decimal.", "🪜 Respeta siempre el orden PAPOMUDAS.", "² Eleva al cuadrado multiplicando la fracción por sí misma."],
      },
    },
  ],
};
