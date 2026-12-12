// Metáfora: Tren Recto y «Mantén, Cambia, Da Vuelta» — multiplicar toma parte de una parte; dividir cuenta cuántos caben.
const barra = (parts, filled, partLabel, caption, total = "1 barra") => ({ type: "bar", total, parts, filled, partLabel, caption });

export default {
  id: "fracciones-mult",
  title: "Multiplicar y dividir fracciones",
  grade: "7° Básico",
  beats: [
    {
      say: "Multiplicar fracciones significa tomar una parte de otra parte. Por ejemplo, un medio por un cuarto es calcular la mitad de un cuarto.",
      visual: { type: "cards", items: [{ icon: "🍫", title: "Una parte de una parte", text: "1/2 · 1/4 = la mitad de un cuarto" }] },
    },
    {
      say: "Primero marcamos un cuarto de la barra.",
      visual: barra(4, 1, "1/4", "1/4"),
      eq: "1/4",
    },
    {
      say: "Si cortamos cada cuarto por la mitad, la barra queda en ocho trozos iguales. La mitad de un cuarto es un octavo.",
      visual: barra(8, 1, "1/8", "la mitad de 1/4"),
      eq: "1/2 · 1/4 = {{1/8}}",
    },
    {
      say: "Por eso multiplicar fracciones sigue el truco del tren recto: numerador por numerador en línea recta arriba, y denominador por denominador abajo. Dos tercios por cuatro quintos da ocho quinceavos. Ojo: al multiplicar nunca multipliques cruzado.",
      visual: { type: "lines", lines: ["🚂 Tren recto: arriba × arriba, abajo × abajo", "2/3 · 4/5 = (2 · 4) / (3 · 5)", "= {{8/15}}   (⚠️ no cruzado)"] },
    },
    {
      say: "Dividir por una fracción es preguntar cuántas veces cabe un trozo dentro de otro. Dos dividido en un cuarto pregunta: ¿cuántos cuartos caben en dos barras enteras?",
      visual: { type: "cards", items: [{ icon: "🔍", title: "¿Cuántas veces cabe?", text: "2 ÷ 1/4 = ¿cuántos cuartos hay en 2 barras?" }] },
    },
    {
      say: "Cada barra tiene cuatro cuartos, así que en dos barras caben ocho. Dos dividido en un cuarto es ocho.",
      visual: barra(8, 8, "1/4", "8 cuartos en 2 barras", "2 barras"),
      eq: "2 ÷ 1/4 = {{8}}",
    },
    {
      say: "Para dividir rápido sin equivocarte usa el truco Mantén, Cambia, Da vuelta: mantienes la primera fracción intacta, cambias el dividir por multiplicar y das vuelta solo la segunda fracción. En dos quintos dividido en un décimo queda dos quintos por diez partidos en uno: veinte quintos, igual cuatro. Cuidado: nunca des vuelta la primera fracción.",
      visual: {
        type: "lines",
        lines: [
          "🔄 Mantén · Cambia · Da vuelta (solo la 2.ª)",
          "2/5 ÷ 1/10  =  2/5 · [[10/1]]",
          "= 20/5 = {{4}}",
        ],
      },
      eq: "2/5 ÷ 1/10 = {{4}}",
    },
    {
      say: "Recuerda el tren recto y Mantén, Cambia, Da vuelta: para multiplicar vas recto arriba por arriba y abajo por abajo; para dividir mantienes la primera, cambias a multiplicación y das vuelta solo la segunda.",
      visual: {
        type: "list",
        title: "Parte de una Parte y Cuántos Caben",
        items: [
          "🚂 Multiplicar = tren recto (arriba × arriba, abajo × abajo).",
          "🔄 Dividir = Mantén la 1.ª, Cambia ÷ por ·, Da vuelta la 2.ª.",
          "⚠️ Nunca multipliques cruzado al multiplicar ni voltees la primera al dividir.",
        ],
      },
    },
  ],
};
