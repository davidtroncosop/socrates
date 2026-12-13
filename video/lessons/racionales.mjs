// Metáfora: Agrandar Ambos Platillos — multiplica ambos platillos por 10: la balanza sigue igual y se van las comas.
const bal = (left, right, more = {}) => ({ type: "balance", x: 8, left, right, ...more });

export default {
  id: "racionales",
  title: "Ecuaciones con racionales y decimales",
  grade: "8° Básico",
  beats: [
    {
      say: "Una ecuación con racionales y decimales es una igualdad con números con coma donde puedes multiplicar ambos platillos por diez o por cien para trabajar solo con enteros. Primero míralo en la balanza: cero coma cinco equis es media bolsa, y aquí media bolsa y tres bolitas pesan siete bolitas.",
      visual: bal({ halves: 1, balls: 3 }, { balls: 7 }),
      eq: "0,5x + 3 = 7",
    },
    {
      say: "Primero, como siempre, sacamos tres bolitas de cada lado. Media bolsa pesa lo mismo que cuatro bolitas.",
      visual: bal({ halves: 1 }, { balls: 4 }),
      eq: "0,5x = 4",
    },
    {
      say: "Si media bolsa pesa cuatro, ¿cuánto pesa la bolsa entera? El doble: ocho.",
    },
    {
      say: "En la balanza, eso es duplicar lo que hay en cada plato. Si duplicas los dos lados, el equilibrio se mantiene. Equis es igual a ocho.",
      visual: bal({ bags: 1 }, { balls: 8 }, { reveal: true }),
      eq: "0,5x [[· 2]] = 4 [[· 2]]  →  x = 8",
    },
    {
      say: "Y aquí está el truco de agrandar ambos platillos: igual que cero coma cinco metros son cincuenta centímetros, si multiplicas los dos platillos por diez o por cien, la balanza sigue en equilibrio y los decimales desaparecen.",
      visual: { type: "cards", items: [{ icon: "⚖️", title: "Agranda ambos platillos ×10", text: "Multiplica toda la ecuación por 10 o 100 y desaparecen las comas" }] },
      eq: "",
    },
    {
      say: "Agrandemos ambos platillos por diez en cero coma dos equis menos uno igual a tres: multiplicamos todos los términos por diez y queda dos equis menos diez igual a treinta.",
      visual: { type: "lines", lines: ["0,2x − 1 = 3", "[[· 10]]   2x − 10 = 30"] },
    },
    {
      say: "Sumamos diez: dos equis igual a cuarenta. Equis es veinte.",
      visual: { type: "lines", lines: ["0,2x − 1 = 3", "[[· 10]]   2x − 10 = 30", "2x = 40", "x = 20"] },
    },
    {
      say: "Comprobamos: cero coma dos por veinte es cuatro, menos uno, tres. ¡Correcto!",
      visual: { type: "lines", lines: ["0,2x − 1 = 3", "[[· 10]]   2x − 10 = 30", "2x = 40", "x = 20", "{{0,2 · 20 − 1 = 3 ✓}}"] },
    },
    {
      say: "Ojo con el error más común: agrandar por diez alcanza a todos los términos, también el entero que está solo. Si te olvidas del menos uno, la balanza se desequilibra.",
      visual: { type: "cards", items: [{ icon: "⚠️", title: "Todos los términos", text: "0,2x − 1 = 3 → 2x − 10 = 30, no 2x − 1 = 3" }] },
    },
    {
      say: "Paso a paso, con equis medios más uno igual cuatro. Paso uno: quita el uno, restando en los dos lados. Paso dos: deshaz la división multiplicando por dos. Paso tres: comprueba.",
      visual: { type: "lines", lines: ["Paso 1: x/2 = 4 − 1 = 3", "Paso 2: x = 3 · 2 = 6", "Paso 3: 6/2 + 1 = 4 ✓"] },
      eq: "",
    },
    {
      say: "Recuerda: agranda ambos platillos. Multiplica toda la ecuación por diez o por cien, incluidos los enteros sueltos: la balanza sigue en equilibrio y los decimales desaparecen.",
      visual: {
        type: "list",
        title: "Agrandar Ambos Platillos",
        items: ["⚖️ Agranda ambos platillos por 10 o 100 y desaparecen los decimales.", "⚠️ Incluye también los enteros sueltos.", "⚖️ 0,5x es media bolsa: duplica ambos lados para despejar."],
      },
    },
  ],
};
