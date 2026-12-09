// Metáfora: Parte de una Parte y Cuántos Caben — multiplicar toma una parte de una parte; dividir cuenta cuántas veces cabe.
// Metáforas: multiplicar es tomar una parte de una parte; dividir es contar
// cuántas veces cabe un trozo.
const barra = (parts, filled, partLabel, caption, total = "1 barra") => ({ type: "bar", total, parts, filled, partLabel, caption });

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
      say: "Primero, un cuarto de la barra.",
      visual: barra(4, 1, "1/4", "1/4"),
      eq: "1/4",
    },
    {
      say: "Si cortamos cada cuarto por la mitad, la barra queda en ocho trozos. La mitad de un cuarto es un octavo.",
      visual: barra(8, 1, "1/8", "la mitad de 1/4"),
      eq: "1/2 · 1/4 = {{1/8}}",
    },
    {
      say: "Por eso la regla es arriba por arriba y abajo por abajo: abajo se multiplican los cortes, arriba los trozos que tomas. Dos tercios por cuatro quintos: ocho quinceavos.",
      visual: { type: "lines", lines: ["2/3 · 4/5", "= (2 · 4)/(3 · 5)", "= {{8/15}}"] },
    },
    {
      say: "Dividir por una fracción es preguntar cuántas veces cabe. Dos dividido en un cuarto: ¿cuántos cuartos caben en dos barras?",
      visual: { type: "cards", items: [{ icon: "🔍", title: "¿Cuántas veces cabe?", text: "2 ÷ 1/4 = ¿cuántos cuartos hay en 2 barras?" }] },
    },
    {
      say: "Cada barra tiene cuatro cuartos: en dos barras hay ocho. Dos dividido en un cuarto es ocho.",
      visual: barra(8, 8, "1/4", "8 cuartos en 2 barras", "2 barras"),
      eq: "2 ÷ 1/4 = {{8}}",
    },
    {
      say: "¿Por qué se da vuelta la segunda fracción? En cada entero caben diez décimos; en dos quintos de entero caben dos quintos por diez, cuatro décimos. Dividir por un décimo es lo mismo que multiplicar por diez.",
      visual: { type: "lines", lines: ["2/5 ÷ 1/10", "= 2/5 · 10/1", "= 20/5 = {{4}}"] },
    },
    {
      say: "Recuerda: parte de una parte y cuántos caben. Multiplicar es tomar una parte de una parte: arriba por arriba y abajo por abajo. Dividir es contar cuántas veces cabe: por eso se da vuelta la segunda y se multiplica.",
      visual: {
        type: "list",
        title: "Parte de una Parte y Cuántos Caben",
        items: ["🍕 · es tomar una parte de una parte.", "✖️ Arriba por arriba, abajo por abajo.", "🔍 ÷ es contar cuántas veces cabe.", "🔄 Da vuelta la segunda y multiplica."],
      },
    },
  ],
};
