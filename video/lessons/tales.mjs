// Metáfora: La Sombra del Sol — con el mismo sol, sombras y alturas guardan exactamente la misma proporción.
export default {
  id: "tales",
  title: "Teorema de Tales",
  grade: "1° Medio",
  beats: [
    {
      say: "Cuando el sol ilumina un patio, sus rayos paralelos proyectan sombras proporcionales a cada altura. Eso es el teorema de Tales: cuando unas rectas paralelas cortan a dos rectas, los trozos quedan en la misma proporción.",
      visual: { type: "tales", k: 2, labels: ["", "", "", ""] },
    },
    {
      say: "Mira los cortes: en la recta de arriba, los trozos miden dos y cuatro. En la de abajo, el primero mide tres y buscamos equis.",
      visual: { type: "tales", k: 2, labels: ["2", "4", "3", "x"] },
    },
    {
      say: "Como los rayos paralelos mantienen exacta la proporción, si cuatro es el doble de dos arriba, entonces equis también es el doble de tres abajo: seis.",
      eq: "2/4 = 3/x → x = 6",
    },
    {
      say: "Ojo con el error típico: aquí nunca se suma. De dos a cuatro hay dos más, pero lo que manda es que se multiplicó por dos, así que tres por dos da seis, no cinco.",
      visual: { type: "cards", items: [{ icon: "⚠️", title: "Se multiplica, no se suma", text: "4 es 2 · 2, así que x = 3 · 2 = 6 (no 5)" }] },
      eq: "",
    },
    {
      say: "Así medía Tales la altura de una pirámide usando la sombra del sol. Un poste de dos metros da tres metros de sombra. Si la sombra del edificio mide treinta, diez veces más, el edificio mide dos por diez: veinte metros.",
      visual: { type: "lines", lines: ["poste 2 m → sombra 3 m", "edificio ? → sombra 30 m", "30 = 3 · 10 → 2 · 10 = {{20 m}}"] },
    },
    {
      say: "Recuerda la sombra del sol: con rayos o rectas paralelas, sombras y alturas guardan exactamente la misma proporción; busca por cuánto se multiplicó un lado y aplícalo al otro, nunca sumes.",
      visual: {
        type: "list",
        title: "La Sombra del Sol",
        items: ["☀️ Sombras y alturas guardan la misma proporción.", "✖️ Multiplica por el mismo factor, nunca sumes.", "📐 Si hay paralelas, los trozos son proporcionales."],
      },
    },
  ],
};
