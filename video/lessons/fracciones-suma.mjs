// Metáfora: Trozos del Mismo Tamaño — iguala el denominador antes de sumar; el número de abajo nunca se suma.
const barra = (parts, filled, partLabel, caption) => ({ type: "bar", total: "1 barra", parts, filled, partLabel, caption });

export default {
  id: "fracciones-suma",
  title: "Sumar y restar fracciones",
  grade: "6° Básico",
  beats: [
    {
      say: "Sumar o restar fracciones consiste en juntar o quitar partes del mismo tamaño con igual denominador. Imagina una barra de chocolate cortada en cinco trozos iguales: si comes un quinto y luego dos quintos más, puedes juntarlos directo porque son trozos del mismo tamaño.",
      visual: barra(5, 1, "1/5", "Un quinto, y vienen dos más"),
      eq: "1/5 + 2/5",
    },
    {
      say: "Un trozo más dos trozos son tres trozos: tres quintos. Fíjate que el cinco de abajo no cambia, porque solo nombra el tamaño de cada trozo.",
      visual: barra(5, 3, "1/5", "3 trozos de 1/5"),
      eq: "1/5 + 2/5 = 3/5",
    },
    {
      say: "Un error muy común es sumar también los de abajo y escribir tres décimos. Pero al juntar trozos de una barra de chocolate, los trozos no se achican.",
      visual: { type: "cards", items: [{ icon: "⚠️", title: "El de abajo nunca se suma", text: "1/5 + 2/5 no es 3/10: los trozos no se achican al juntarlos" }] },
      eq: "",
    },
    {
      say: "¿Y si tienes un medio más un cuarto? Ahora los trozos son de distinto tamaño, y no se pueden contar juntos así no más.",
      visual: barra(2, 1, "1/2", "Un medio y un cuarto: trozos distintos"),
      eq: "1/2 + 1/4",
    },
    {
      say: "Primero cortamos la mitad en dos trozos iguales: un medio es lo mismo que dos cuartos. Ahora todos son trozos del mismo tamaño.",
      visual: barra(4, 2, "1/4", "1/2 = 2/4"),
      eq: "1/2 = 2/4",
    },
    {
      say: "Dos cuartos más un cuarto son tres cuartos. Para restar es exactamente igual: iguala los trozos primero y después resta solo arriba.",
      visual: barra(4, 3, "1/4", "2/4 + 1/4 = 3/4"),
      eq: "1/2 + 1/4 = 2/4 + 1/4 = 3/4",
    },
    {
      say: "Probemos con un medio más un tercio: busca el denominador común seis, transforma en tres sextos y dos sextos, y suma arriba: cinco sextos.",
      visual: { type: "lines", lines: ["Paso 1: abajo común: 6", "Paso 2: 1/2 = 3/6 y 1/3 = 2/6", "Paso 3: 3/6 + 2/6 = {{5/6}}"] },
      eq: "",
    },
    {
      say: "Recuerda trozos del mismo tamaño: iguala el denominador antes de sumar o restar, opera solo los números de arriba, y el número de abajo nunca se suma.",
      visual: {
        type: "list",
        title: "Trozos del Mismo Tamaño",
        items: ["🍫 Solo se suman trozos del mismo tamaño.", "✂️ Iguala el denominador antes de sumar o restar.", "🚫 El número de abajo nunca se suma."],
      },
      eq: "",
    },
  ],
};
