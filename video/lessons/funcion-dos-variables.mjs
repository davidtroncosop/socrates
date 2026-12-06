// Metáfora: La Máquina de Dos Entradas — reemplaza cada letra por su valor y calcula sin mezclar ambas entradas.
export default {
  id: "funcion-dos-variables",
  title: "Funciones de dos variables",
  grade: "1° Medio",
  beats: [
    {
      say: "Imagina una máquina de dos entradas en la boletería del cine: por una entran adultos a dos mil pesos y por la otra niños a mil. El total depende de ambas cantidades.",
      visual: { type: "cards", items: [{ icon: "🎟️", title: "Adulto $2.000 · Niño $1.000", text: "Una máquina con dos entradas distintas" }] },
    },
    {
      say: "Si equis son los adultos e y son los niños, la máquina calcula dos mil equis más mil y.",
      eq: "f(x, y) = 2.000x + 1.000y",
      visual: { type: "lines", lines: ["x = adultos", "y = niños"] },
    },
    {
      say: "Con dos adultos y tres niños, reemplazas equis por dos e y por tres: cuatro mil más tres mil da siete mil pesos.",
      visual: { type: "lines", lines: ["f(2, 3) = 2.000 · [[2]] + 1.000 · [[3]]", "= 4.000 + 3.000", "= {{7.000}}"] },
    },
    {
      say: "Cuidado con no mezclar las dos entradas: el primer número siempre es equis y el segundo es y. Tres adultos y dos niños dan ocho mil, no siete mil.",
      visual: { type: "lines", lines: ["f(3, 2) = 6.000 + 2.000 = 8.000", "f(2, 3) ≠ f(3, 2)"] },
    },
    {
      say: "También puedes despejar una de las entradas. Si pagaron siete mil con dos adultos, los niños pagaron tres mil: entraron tres niños.",
      visual: { type: "lines", lines: ["4.000 + 1.000y = 7.000", "1.000y = 3.000", "y = {{3}}"] },
      eq: "",
    },
    {
      say: "Recuerda la máquina de dos entradas: reemplaza cada letra por su valor respetando el orden, primero equis y después ye, y calcula sin mezclar ambas entradas.",
      visual: {
        type: "list",
        title: "La Máquina de Dos Entradas",
        items: ["⚙️ Dos entradas distintas: primero x, después y.", "🔁 Reemplaza cada letra por su valor sin mezclarlas.", "🔍 Si conoces el total y una entrada, despeja la otra."],
      },
    },
  ],
};
