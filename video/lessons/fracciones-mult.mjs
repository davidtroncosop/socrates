// Metáfora: Trozo de un Trozo — multiplica arriba por arriba y abajo por abajo; dividir cuenta cuántas veces cabe.
export default {
  id: "fracciones-mult",
  title: "Multiplicar y dividir fracciones",
  grade: "7° Básico",
  beats: [
    {
      say: "Imagina que te quedó un tercio de pizza y te comes solo la mitad de ese trozo. Multiplicar fracciones es eso: tomar un trozo de un trozo.",
      visual: { type: "cards", items: [{ icon: "🍕", title: "Trozo de un Trozo", text: "1/2 · 1/3 es la mitad de un tercio de pizza" }] },
    },
    {
      say: "Partimos con un tercio de la pizza.",
      visual: { type: "bar", total: "1 pizza", parts: 3, filled: 1, partLabel: "1/3", caption: "Un tercio" },
      eq: "1/3",
    },
    {
      say: "Si cortas cada tercio por la mitad, toda la pizza queda en seis trozos. Así ves por qué la mitad de un tercio es un sexto.",
      visual: { type: "bar", total: "1 pizza", parts: 6, filled: 1, partLabel: "1/6", caption: "La mitad de un tercio" },
      eq: "1/2 · 1/3 = 1/6",
    },
    {
      say: "La regla rápida es directa: multiplica arriba por arriba y abajo por abajo. Dos tercios por tres cuartos da seis doceavos, que simplificado es un medio. Ojo: aquí no se busca denominador común.",
      visual: { type: "lines", lines: ["2/3 · 3/4", "= (2 · 3) / (3 · 4)", "= 6/12 = {{1/2}}"] },
      eq: "",
    },
    {
      say: "En cambio, dividir por una fracción pregunta cuántas veces cabe un trozo. Tres dividido en un medio pregunta: ¿cuántas medias pizzas caben en tres pizzas?",
      visual: { type: "cards", items: [{ icon: "➗", title: "Dividir: ¿cuántas veces cabe?", text: "3 ÷ 1/2: ¿cuántas mitades caben en 3 pizzas?" }] },
    },
    {
      say: "Cada pizza tiene dos mitades, así que en tres pizzas caben seis mitades. Por eso tres dividido en un medio es seis: al dividir por una fracción chica, el resultado puede ser más grande.",
      visual: { type: "bar", total: "3 pizzas", parts: 6, filled: 6, partLabel: "1/2", caption: "6 mitades" },
      eq: "3 ÷ 1/2 = 6",
    },
    {
      say: "Para dividir dos fracciones, como dos tercios dividido en un cuarto, da vuelta la segunda fracción y multiplica directo: dos tercios por cuatro partido en uno da ocho tercios.",
      visual: { type: "lines", lines: ["Paso 1: 2/3 ÷ 1/4 → 2/3 · 4/1", "Paso 2: 8/3", "Paso 3: ya no se simplifica: {{8/3}}"] },
      eq: "",
    },
    {
      say: "Recuerda trozo de un trozo: para multiplicar fracciones multiplica arriba por arriba y abajo por abajo; para dividir, cuenta cuántas veces cabe dando vuelta la segunda fracción y multiplicando.",
      visual: {
        type: "list",
        title: "Trozo de un Trozo",
        items: ["🍕 Multiplicar es un trozo de un trozo: arriba por arriba, abajo por abajo.", "➗ Dividir cuenta cuántas veces cabe.", "🔄 Para dividir fracciones, invierte la segunda y multiplica."],
      },
      eq: "",
    },
  ],
};
