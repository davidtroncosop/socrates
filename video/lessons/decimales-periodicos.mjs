// Metáfora: Nueves y Ceros en el Piso — cada cifra periódica pone un 9 abajo; cada anteperíodo agrega un 0.
export default {
  id: "decimales-periodicos",
  title: "Decimales periódicos y semiperiódicos",
  grade: "1° Medio",
  beats: [
    {
      say: "Un decimal periódico repite cifras para siempre, como cero coma seis periódico, pero sigue siendo una fracción exacta. ¿Por qué abajo va un nueve en vez de un diez? Si llamas x a cero coma seis periódico y multiplicas por diez, al restar x desaparece toda la cola infinita: nueve x igual seis, así que x es seis novenos.",
      visual: {
        type: "lines",
        lines: [
          "10x = 6,666…",
          " − x = 0,666…",
          "  9x = 6  ⇒  x = {{6/9}} = 2/3",
        ],
      },
      eq: "0,6̄ = {{6/9}}",
    },
    {
      say: "De ese truco nace la regla de nueves y ceros en el piso: para un periódico puro con entero cero, arriba va el período y abajo tantos nueves como cifras periódicas. Si hay parte entera, como dos coma uno periódico, juntas veintiuno y restas el entero dos: diecinueve novenos.",
      visual: {
        type: "bar",
        total: "2,1̄ = (21 − 2) / 9 = 19/9",
        parts: 9,
        filled: 1,
        partLabel: "1/9",
        caption: "Cada noveno vale 0,111… (un 9 abajo por la cifra periódica)",
      },
      eq: "2,1̄ = (21 − 2) / 9 = {{19/9}}",
    },
    {
      say: "Cuando aparece una cifra decimal que no se repite antes del período, se llama semiperiódico, como cero coma cuarenta y uno con solo el uno periódico. Arriba pones todo menos lo que no se repite: cuarenta y uno menos cuatro, treinta y siete. Abajo pones un nueve por la cifra periódica y un cero por el anteperíodo: noventa.",
      visual: {
        type: "table",
        width: 1120,
        headers: ["Tipo", "Ejemplo", "Numerador", "Denominador"],
        rows: [
          ["Periódico puro", "0,6̄", "6", "{{9}}"],
          ["Con entero", "2,1̄", "21 − 2 = 19", "{{9}}"],
          ["Semiperiódico", "0,41̄", "41 − 4 = 37", "{{90}}"],
        ],
      },
      eq: "0,41̄ = (41 − 4) / 90 = {{37/90}}",
    },
    {
      say: "Ojo con dos trampas clásicas: primera, nunca pongas diez o cien abajo cuando hay rayita periódica, porque diez es solo para decimales finitos. Segunda, en los semiperiódicos o con parte entera, jamás olvides restar arriba todo lo que queda fuera de la rayita.",
      visual: {
        type: "cards",
        items: [
          { icon: "🚫", title: "Trampa 1 · Piso", text: "0,6 = 6/10 (finito), pero 0,6̄ = 6/9 (infinito)." },
          { icon: "➖", title: "Trampa 2 · Restar", text: "Arriba siempre resta todo lo que NO tiene rayita." },
        ],
      },
      eq: "Todo sin coma − lo no periódico",
    },
    {
      say: "Recuerda nueves y ceros en el piso: arriba anotas todo sin coma menos lo que no se repite, y abajo pones un nueve por cada cifra periódica seguido de un cero por cada cifra decimal que no se repite.",
      visual: {
        type: "list",
        title: "Nueves y Ceros en el Piso",
        items: [
          "🔢 Arriba: número completo sin coma − parte no periódica.",
          "9️⃣ Abajo: un 9 por cada cifra bajo la rayita.",
          "0️⃣ Abajo: un 0 por cada cifra decimal fuera de la rayita.",
          "✂️ Simplifica la fracción al final si se puede.",
        ],
      },
      eq: "",
    },
  ],
};
