// Metáfora: El Árbol del Clóset — cada elección abre ramas: multiplica las opciones de cada paso.
// cada nueva elección multiplica las ramas.
const outfit = (label) => ({ icon: "👖", count: 3, cols: 3, label });

export default {
  id: "combinatoria",
  title: "Contar todas las combinaciones",
  grade: "8° Básico",
  beats: [
    {
      say: "La combinatoria consiste en contar todas las formas distintas de combinar opciones sin tener que listarlas una por una. Imagina el truco del árbol del clóset: tienes cuatro poleras y tres pantalones; ¿cuántas tenidas distintas puedes armar?",
      visual: { type: "cards", items: [{ icon: "👕", title: "4 poleras", text: "" }, { icon: "👖", title: "3 pantalones", text: "" }] },
    },
    {
      say: "Cada polera se prueba con los tres pantalones. La roja, con tres. La azul, con tres. La verde y la blanca, también.",
      visual: { type: "tokens", size: 54, groups: [outfit("roja"), outfit("azul"), outfit("verde"), outfit("blanca")] },
      eq: "3 + 3 + 3 + 3",
    },
    {
      say: "Son cuatro grupos de tres: cuatro por tres, doce tenidas. En un árbol, cada polera abre tres ramas.",
      visual: {
        type: "probspace",
        kind: "tree",
        root: "4 poleras",
        branches: [
          { p1: "3", label: "roja", highlight: true },
          { p1: "3", label: "azul", highlight: true },
          { p1: "3", label: "verde", highlight: true },
          { p1: "3", label: "blanca", highlight: true },
        ],
        footer: "4 ramas · 3 pantalones cada una = 12",
      },
      eq: "4 · 3 = {{12}}",
    },
    {
      say: "Un error común es sumar: cuatro más tres es siete. Pero cada polera se combina con cada pantalón, por eso se multiplica.",
      visual: { type: "cards", items: [{ icon: "⚠️", title: "No se suma", text: "4 + 3 = 7 ✗   ·   4 · 3 = 12 ✓" }] },
    },
    {
      say: "Si además eliges entre cinco pares de zapatillas, cada una de las doce tenidas abre cinco ramas nuevas: doce por cinco, sesenta.",
      visual: { type: "lines", lines: ["4 · 3 · 5", "= 12 · 5 = {{60}}"] },
    },
    {
      say: "Un candado de cuatro ruedas, cada una del cero al nueve, tiene diez opciones por rueda: diez por diez por diez por diez, diez mil claves.",
      visual: { type: "powerladder", base: "10", direction: "up", steps: [{ expr: "4 ruedas", val: "10.000" }, { expr: "2 ruedas", val: "100" }, { expr: "1 rueda", val: "10" }], arrows: ["× 100", "× 10"], focus: 0 },
      eq: "10 · 10 · 10 · 10 = {{10.000}}",
    },
    {
      say: "Recuerda el árbol del clóset: cada elección abre ramas, una por cada opción; para contar todas las combinaciones, multiplica las opciones de cada paso, nunca las sumes.",
      visual: {
        type: "list",
        title: "El Árbol del Clóset",
        items: ["🌳 Cada elección abre ramas.", "✖️ Multiplica las opciones de cada elección.", "🚫 No se suman."],
      },
    },
  ],
};
