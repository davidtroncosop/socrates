// Metáfora: Dos Pistas en la Historia — una ecuación cuenta objetos (x + y) y la otra cuenta plata o patas.
export default {
  id: "problemas-sistemas",
  title: "Problemas con sistemas 2×2",
  grade: "1° Medio",
  beats: [
    {
      say: "El clásico problema de las monedas se resuelve fácil si descubres las dos pistas escondidas en la historia. Imagina que tienes trece monedas entre cien y quinientos pesos que en total suman cuatro mil cien pesos. ¿Cuántas hay de cada una?",
      visual: {
        type: "cards",
        items: [
          { icon: "🪙", title: "Pista 1 · Cantidad", text: "x + y = 13 monedas en total" },
          { icon: "💰", title: "Pista 2 · Valor", text: "100x + 500y = $4.100 en total" },
        ],
      },
      eq: "x = monedas de $100  ·  y = monedas de $500",
    },
    {
      say: "Siempre arma el mismo par de ecuaciones: la primera cuenta los objetos, x más y igual trece; la segunda cuenta el dinero, cien x más quinientos y igual cuatro mil cien. Antes de resolver, borra dos ceros dividiendo toda la segunda ecuación por cien: queda x más cinco y igual cuarenta y uno.",
      visual: {
        type: "machine",
        input: "100x + 500y = 4.100",
        ops: [
          { tag: "divide por 100", name: "÷ 100", out: "x + 5y = 41" },
          { tag: "resta x + y = 13", name: "− (x + y = 13)", out: "4y = 28" },
        ],
        label: "Al restar, la x desaparece de golpe",
      },
      eq: "4y = 28  ⇒  y = {{7}} de $500",
    },
    {
      say: "Como cuatro y vale veintiocho, y vale siete monedas de quinientos pesos. Luego vuelves a la pista uno: como había trece monedas en total, trece menos siete da seis monedas de cien pesos. Comprobemos: seis por cien son seiscientos, siete por quinientos son tres mil quinientos; juntos dan cuatro mil cien.",
      visual: {
        type: "table",
        width: 1120,
        headers: ["Moneda", "Cantidad", "Subtotal"],
        rows: [
          ["$100 (x)", "6", "$600"],
          ["$500 (y)", "7", "$3.500"],
          ["Total", "{{13 monedas}}", "{{$4.100 ✓}}"],
        ],
      },
      eq: "6 · 100 + 7 · 500 = {{$4.100 ✓}}",
    },
    {
      say: "El mismo molde sirve para billetes, entradas de cine o granjas con cabezas y patas: siempre hay una ecuación de cantidad total y una ecuación de valor total. Ojo con la trampa clásica: cuando ya despejas una letra, vuelve a leer la pregunta para asegurarte de responder la incógnita que te pidieron, no la otra.",
      visual: {
        type: "cards",
        items: [
          { icon: "👀", title: "Trampa clásica", text: "Si despejaste y ($500), revisa si te preguntan x ($100) o y ($500)." },
          { icon: "🔁", title: "Mismo molde", text: "Monedas, billetes, entradas y cabezas-patas usan las mismas 2 pistas." },
        ],
      },
      eq: "Lee la pregunta final antes de responder",
    },
    {
      say: "Recuerda dos pistas en la historia: define x e y, escribe una ecuación para la cantidad total y otra para el valor total, simplifica los ceros, resta las ecuaciones y comprueba respondiendo la incógnita exacta que te piden.",
      visual: {
        type: "list",
        title: "Dos Pistas en la Historia",
        items: [
          "🏷️ Define claro qué cuenta x y qué cuenta y.",
          "1️⃣ Pista 1: cantidad total (x + y = total).",
          "2️⃣ Pista 2: valor total en plata o patas (y simplifica ceros).",
          "✅ Comprueba en el enunciado y revisa cuál letra te preguntaron.",
        ],
      },
      eq: "",
    },
  ],
};
