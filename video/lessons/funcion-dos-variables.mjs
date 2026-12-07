// Metáfora: La Máquina de Dos Entradas y la Rampa 3D — dos variables (x, y)
// en el piso definen una altura z = f(x, y) sobre una superficie 3D.
export default {
  id: "funcion-dos-variables",
  title: "Funciones de dos variables",
  grade: "1° Medio",
  beats: [
    {
      say: "Muchas cuentas dependen de dos cantidades a la vez. En un parque, cada entrada de adulto cuesta tres mil pesos y cada entrada de niño mil quinientos. Sobre el piso de adultos y niños se levanta una rampa en tres dimensiones cuya altura es el precio total.",
      visual: {
        type: "planes3d",
        mode: "surface",
        fn: { a: 3, b: 1.5, c: 0 },
        maxX: 5,
        maxY: 5,
        axisLabels: { x: "x adultos", y: "y niños", z: "total (miles $)" },
        caption: "Cada par (x, y) tiene su propia altura z",
      },
      eq: "f(x, y) = 3x + 1,5y",
    },
    {
      say: "Para evaluar f de tres coma dos, ubicamos tres adultos en equis y dos niños en y. El pilar sube hasta la superficie: tres por tres es nueve, más uno coma cinco por dos que es tres, doce mil pesos en total.",
      visual: {
        type: "planes3d",
        mode: "surface",
        fn: { a: 3, b: 1.5, c: 0 },
        maxX: 5,
        maxY: 5,
        point: [3, 2],
        pointLabel: "f(3, 2) = 12 ($12.000)",
        axisLabels: { x: "x adultos", y: "y niños", z: "miles $" },
      },
      eq: "f(3, 2) = 3·3 + 1,5·2 = {{12}}",
    },
    {
      say: "Cuidado: el orden de las entradas importa. Si invertimos a dos adultos y tres niños, f de dos coma tres baja a diez coma cinco, es decir diez mil quinientos pesos. Otro punto en el piso, otra altura en la rampa.",
      visual: {
        type: "planes3d",
        mode: "surface",
        fn: { a: 3, b: 1.5, c: 0 },
        maxX: 5,
        maxY: 5,
        point: [2, 3],
        pointLabel: "f(2, 3) = 10,5 ($10.500)",
        axisLabels: { x: "x adultos", y: "y niños", z: "miles $" },
        caption: "El orden importa: f(3, 2) ≠ f(2, 3)",
      },
      eq: "f(2, 3) = 3·2 + 1,5·3 = {{10,5}}",
    },
    {
      say: "Una tabla resume varias combinaciones posibles. ¿Y si sabemos que un grupo con cuatro adultos pagó quince mil pesos en total? Podemos descubrir cuántos niños iban.",
      visual: {
        type: "table",
        headers: ["Adultos (x)", "Niños (y)", "f(x, y) en miles $"],
        rows: [
          ["3", "2", "$12.000"],
          ["2", "3", "$10.500"],
          ["4", "?", "{{$15.000}}"],
        ],
        highlight: 2,
      },
      eq: "",
    },
    {
      say: "Reemplazamos equis por cuatro: tres por cuatro es doce. Restamos doce a quince y queda uno coma cinco y igual tres; dividiendo por uno coma cinco, iban dos niños.",
      visual: {
        type: "lines",
        lines: ["3 · 4 + 1,5y = 15", "12 + 1,5y = 15", "1,5y = 3  →  y = {{2}} niños"],
      },
      eq: "Con el total y x, despejas y",
    },
    {
      say: "Recuerda la rampa de dos entradas: el primer número siempre reemplaza a equis, el segundo a y, y si conoces el total junto a una variable, despejas la otra como una ecuación normal.",
      visual: {
        type: "list",
        title: "Funciones de Dos Variables",
        items: [
          "⚙️ Dos entradas (x, y) producen una sola salida z = f(x, y).",
          "🎯 El orden importa: primero x, después y.",
          "🔁 Para evaluar, reemplaza cada letra por su número.",
          "⚖️ Si conoces z y una letra, despejas la otra.",
        ],
      },
      eq: "",
    },
  ],
};
