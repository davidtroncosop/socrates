// Metáfora: Dos Compras y el Cruce — compara dos compras: lo que cambia revela un precio; en el gráfico, el cruce.
// lo repetido; en 3D, las dos ecuaciones son rectas que se cruzan en la solución.
export default {
  id: "sistemas",
  title: "Sistemas de dos ecuaciones",
  grade: "1° Medio",
  beats: [
    {
      say: "Un sistema son dos pistas a la vez. Si un completo más un jugo cuestan tres mil pesos, y dos completos más un jugo cuestan cinco mil, compara las dos compras: lo único que cambia es un completo, y eso subió dos mil pesos. Un completo vale dos mil, y el jugo, mil.",
      visual: {
        type: "bars3d",
        stacked: true,
        series: ["Jugo", "Completo(s)"],
        bars: [
          { label: "Compra 1", values: [1000, 2000], display: "$3.000" },
          { label: "Compra 2", values: [1000, 4000], display: "$5.000" },
        ],
        highlight: 1,
        badgeTitle: "Diferencia",
        badge: "1 completo = $2.000",
      },
      eq: "2C + J = 5.000  y  C + J = 3.000",
    },
    {
      say: "En el plano cartesiano, cada ecuación con equis e y dibuja una recta completa de puntos posibles. Imagina dos calles en un mapa: resolver el sistema equis más y igual ocho y equis menos y igual dos es encontrar la esquina exacta donde las dos calles se cruzan.",
      visual: {
        type: "planes3d",
        mode: "lines",
        min: 0,
        max: 8,
        lines: [
          { m: -1, b: 8, color: "blue", label: "x + y = 8" },
          { m: 1, b: -2, color: "amber", label: "x − y = 2" },
        ],
        intersection: [5, 3],
        intersectionLabel: "Cruce: (5, 3)",
      },
      eq: "x + y = 8   y   x − y = 2",
    },
    {
      say: "Con álgebra, sumamos las dos ecuaciones columna por columna: más y con menos y se cancelan. Queda dos equis igual diez, así que equis vale cinco.",
      visual: {
        type: "lines",
        lines: ["  x + y = 8", "+ x − y = 2", "2x = [[10]]  →  x = {{5}}"],
      },
      eq: "Suma las pistas: la y desaparece",
    },
    {
      say: "Ahora reemplazamos equis igual cinco en la primera pista: cinco más y igual ocho, entonces y vale tres. Fíjate en la baliza verde del tablero: el punto cinco coma tres está sobre ambas rectas al mismo tiempo.",
      visual: {
        type: "planes3d",
        mode: "lines",
        min: 0,
        max: 8,
        lines: [
          { m: -1, b: 8, color: "blue", label: "5 + 3 = 8 ✓" },
          { m: 1, b: -2, color: "amber", label: "5 − 3 = 2 ✓" },
        ],
        intersection: [5, 3],
        intersectionLabel: "Solución: x = 5, y = 3",
      },
      eq: "5 + y = 8  →  y = {{3}}",
    },
    {
      say: "Ojo con la trampa: nunca te detengas al hallar solo la equis ni compruebes en una sola ecuación, porque un par puede estar en una recta pero no en el cruce. Aquí cinco más tres es ocho, y cinco menos tres es dos.",
      visual: {
        type: "cards",
        items: [{ icon: "⚠️", title: "Comprueba en las dos pistas", text: "x = 5, y = 3 cumple 5 + 3 = 8 ✓  y  5 − 3 = 2 ✓" }],
      },
      eq: "",
    },
    {
      say: "Recuerda las dos compras y el cruce: al comparar las dos compras, lo que cambia revela un precio; en el gráfico, la respuesta es el punto donde las dos rectas se cruzan. Suma o resta para eliminar una letra, reemplaza y comprueba en ambas.",
      visual: {
        type: "list",
        title: "Dos Compras y el Cruce",
        items: [
          "⚖️ Dos ecuaciones son dos pistas que se cumplen a la vez.",
          "➕ Suma o resta las ecuaciones para que una letra desaparezca.",
          "🎯 Gráficamente, la solución es el cruce de las dos rectas.",
          "🔁 Reemplaza y comprueba siempre en las dos ecuaciones.",
          "⚠️ Ojo con la trampa: no te quedes solo con x; halla ambas letras y comprueba en las dos pistas.",
        ],
      },
    },
  ],
};
