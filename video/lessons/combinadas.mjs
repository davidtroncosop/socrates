// Metáfora: Desarmar la Mochila — abre paréntesis, junta términos semejantes en cada lado y recién despeja x.
const bal = (left, right, more = {}) => ({ type: "balance", x: 5, left, right, ...more });
const solve = ["2(3x − 1) = 4x + 6", "6x − 2 = 4x + 6", "6x [[− 4x]] − 2 = 4x [[− 4x]] + 6", "2x − 2 = 6", "2x = 8", "x = 4"];

export default {
  id: "combinadas",
  title: "Distribución y reducción combinada",
  grade: "8° Básico",
  beats: [
    {
      say: "Resolver una ecuación con paréntesis es como desarmar la mochila al llegar a casa: primero abres los bolsillos y sacas todo, después juntas los términos semejantes de cada lado, y recién ahí despejas la equis.",
      visual: { type: "cards", items: [{ icon: "🎒", title: "Desarmar la mochila", text: "Abre paréntesis, junta semejantes y recién despeja x" }] },
    },
    {
      say: "Mira: dos, por equis más cuatro, igual a dieciocho. El paréntesis es un bolsillo cerrado con una bolsa y cuatro bolitas, y hay dos iguales.",
      visual: bal({ bags: 2, balls: 8 }, { balls: 18 }),
      eq: "2(x + 4) = 18",
    },
    {
      say: "Abrimos los bolsillos distribuyendo: dos grupos nos dan dos bolsas y ocho bolitas. Dos equis más ocho, igual a dieciocho.",
      eq: "2x + 8 = 18",
    },
    {
      say: "Sacamos ocho bolitas de cada lado: dos bolsas pesan diez.",
      visual: bal({ bags: 2 }, { balls: 10 }),
      eq: "2x + 8 [[− 8]] = 18 [[− 8]]",
    },
    {
      say: "Repartimos en dos grupos iguales: equis es cinco.",
      visual: bal({ bags: 2 }, { balls: 10 }, { groups: true, reveal: true }),
      eq: "x = 10 [[÷ 2]] = 5",
    },
    {
      say: "Ese es siempre el orden al desarmar la mochila: abre los paréntesis, junta términos semejantes en cada lado, y recién despeja.",
      visual: { type: "steps", title: "Desarmar la mochila", steps: ["🎒 Abre paréntesis", "🧺 Junta semejantes", "🎯 Despeja x"] },
      eq: "",
    },
    {
      say: "Ahora una más difícil: dos, por tres equis menos uno, igual a cuatro equis más seis.",
      visual: { type: "lines", lines: solve.slice(0, 1) },
    },
    {
      say: "Primero abre el paréntesis: el dos multiplica a cada término de adentro, nunca solo al primero. Queda seis equis menos dos.",
      visual: { type: "lines", lines: solve.slice(0, 2) },
    },
    {
      say: "Después junta semejantes: restamos cuatro equis en ambos lados para juntar las equis. Queda dos equis menos dos, igual a seis.",
      visual: { type: "lines", lines: solve.slice(0, 4) },
    },
    {
      say: "Recién ahora despejas: sumamos dos y dividimos por dos. Equis es cuatro.",
      visual: { type: "lines", lines: solve },
    },
    {
      say: "Comprobamos: dos, por doce menos uno, es veintidós. Y cuatro por cuatro, más seis, también es veintidós. ¡Mochila en orden!",
      visual: { type: "lines", lines: [...solve, "{{2(3 · 4 − 1) = 22   y   4 · 4 + 6 = 22 ✓}}"], size: 64 },
    },
    {
      say: "Paso a paso, con dos por, abre paréntesis, equis más tres, igual a equis más diez. Paso uno: distribuye. Paso dos: junta las equis. Paso tres: despeja. Paso cuatro: comprueba.",
      visual: { type: "lines", lines: ["Paso 1: 2x + 6 = x + 10", "Paso 2: 2x − x = 10 − 6", "Paso 3: x = 4", "Paso 4: 2 · (4 + 3) = 14 = 4 + 10 ✓"] },
      eq: "",
    },
    {
      say: "Recuerda desarmar la mochila: primero abre los paréntesis multiplicando cada término, luego junta los términos semejantes en cada lado y recién al final despeja equis y comprueba.",
      visual: {
        type: "list",
        title: "Desarmar la Mochila",
        items: ["🎒 Abre paréntesis multiplicando a cada término.", "🧺 Junta términos semejantes en cada lado.", "🎯 Recién ahí despeja x y comprueba."],
      },
    },
  ],
};
