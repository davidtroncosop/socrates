// Metáforas: multiplicar es tomar una parte de una parte; dividir es contar
// cuántas veces cabe un trozo.
const pizza = (parts, filled, partLabel, caption, total = "1 pizza") => ({ type: "bar", total, parts, filled, partLabel, caption });

export default {
  id: "fracciones-mult",
  title: "Multiplicar y dividir fracciones",
  grade: "7° Básico",
  beats: [
    {
      say: "Multiplicar por una fracción es tomar una parte de algo. Un medio por un cuarto es la mitad de un cuarto.",
      visual: { type: "cards", items: [{ icon: "🍕", title: "Una parte de una parte", text: "1/2 · 1/4 = la mitad de un cuarto" }] },
    },
    {
      say: "Primero, un cuarto de la pizza.",
      visual: pizza(4, 1, "1/4", "1/4"),
      eq: "1/4",
    },
    {
      say: "Si cortamos cada cuarto por la mitad, la pizza queda en ocho trozos. La mitad de un cuarto es un octavo.",
      visual: pizza(8, 1, "1/8", "la mitad de 1/4"),
      eq: "1/2 · 1/4 = {{1/8}}",
    },
    {
      say: "Por eso la regla es arriba por arriba y abajo por abajo: abajo se multiplican los cortes, arriba los trozos que tomas. Dos tercios por cuatro quintos: ocho quinceavos.",
      visual: { type: "lines", lines: ["2/3 · 4/5", "= (2 · 4)/(3 · 5)", "= {{8/15}}"] },
    },
    {
      say: "Dividir por una fracción es preguntar cuántas veces cabe. Dos dividido en un cuarto: ¿cuántos cuartos caben en dos pizzas?",
      visual: { type: "cards", items: [{ icon: "🔍", title: "¿Cuántas veces cabe?", text: "2 ÷ 1/4 = ¿cuántos cuartos hay en 2 pizzas?" }] },
    },
    {
      say: "Cada pizza tiene cuatro cuartos: en dos pizzas hay ocho. Dos dividido en un cuarto es ocho.",
      visual: pizza(8, 8, "1/4", "8 cuartos en 2 pizzas", "2 pizzas"),
      eq: "2 ÷ 1/4 = {{8}}",
    },
    {
      say: "¿Por qué se da vuelta la segunda fracción? En cada entero caben diez décimos; en dos quintos de entero caben dos quintos por diez, cuatro décimos. Dividir por un décimo es lo mismo que multiplicar por diez.",
      visual: { type: "lines", lines: ["2/5 ÷ 1/10", "= 2/5 · 10/1", "= 20/5 = {{4}}"] },
    },
    {
      say: "Recuerda: para multiplicar, arriba por arriba y abajo por abajo: es tomar una parte de una parte. Y dividir es contar cuántas veces cabe: da vuelta la segunda y multiplica.",
      visual: {
        type: "list",
        title: "Multiplicar y dividir fracciones",
        items: ["🍕 · es tomar una parte de una parte.", "✖️ Arriba por arriba, abajo por abajo.", "🔍 ÷ es contar cuántas veces cabe.", "🔄 Da vuelta la segunda y multiplica."],
      },
    },
  ],
};
