// Metáfora (3D): la recta numérica con zoom. Más cifras no es más grande: se
// compara cifra por cifra desde la coma (0,4 contra 0,38).
const tenths = Array.from({ length: 11 }, (_, i) => Math.round(i) / 10);
const line = (items, x = [0, 1], ticks = tenths) => ({ type: "board3d", axes: "x", x, y: [-1, 1], ticks: { x: ticks }, items });

export default {
  id: "base-decimales-comparar",
  title: "Comparar decimales",
  grade: "6° Básico",
  beats: [
    {
      say: "¿Qué es más: cero coma cinco, o cero coma cuarenta y cinco? Parece que cuarenta y cinco es más… pero miremos la recta.",
      // Con zoom: de 0,40 a 0,55 se ven bien separados.
      visual: line([{ id: "a", kind: "point", at: [0.5, 0], label: "0,5", color: "blue" }, { id: "b", kind: "point", at: [0.45, 0], label: "0,45", color: "red", dy: -0.75 }], [0.39, 0.56], [0.4, 0.42, 0.44, 0.46, 0.48, 0.5, 0.52, 0.54]),
      eq: "0,5  ¿?  0,45",
    },
    { say: "Cero coma cinco son cinco décimos. Cero coma cuarenta y cinco son cuatro décimos y un poco más: queda antes.", eq: "0,5 {{>}} 0,45" },
    {
      say: "El truco: rellena con ceros hasta que tengan el mismo largo, y compara cifra por cifra desde la coma. Cincuenta centésimos le ganan a cuarenta y cinco.",
      visual: { type: "lines", lines: ["0,{{5}}[[0]]", "0,{{4}}5", "50 centésimos > 45 centésimos"] },
      eq: "",
    },
    {
      say: "Tener más cifras no hace mayor a un número. Uno coma tres es mayor que uno coma veinticinco.",
      visual: line(
        [{ id: "c", kind: "point", at: [1.3, 0], label: "1,3", color: "blue" }, { id: "d", kind: "point", at: [1.25, 0], label: "1,25", color: "red", dy: -0.75 }],
        [1, 1.5],
        [1, 1.1, 1.2, 1.3, 1.4, 1.5],
      ),
      eq: "1,3 = 1,30 {{>}} 1,25",
    },
    { say: "Agregar ceros al final no cambia el número: cero coma cinco es lo mismo que cero coma cincuenta.", eq: "0,5 = 0,50 = 0,500" },
    {
      say: "Recuerda: primero la parte entera, después cifra por cifra desde la coma. Y agregar ceros al final no cambia el número.",
      visual: { type: "list", title: "Comparar decimales", items: ["1️⃣ Primero la parte entera", "0️⃣ Rellena con ceros: 0,5 = 0,50", "🔍 Compara cifra por cifra desde la coma"] },
      eq: "",
    },
    {
      // Cierre: la metáfora v2 y su frase gancho (auditoría v2, Catalogo_Metaforas_190).
      say: "Rellena con ceros hasta que tengan el mismo largo: cero coma cincuenta le gana a cero coma cuarenta y cinco. Más cifras no significa más grande.",
      caption: "Rellena con ceros hasta que tengan el mismo largo: 0,50 le gana a 0,45. Más cifras no significa más grande.",
      visual: { type: "cards", items: [{ icon: "🪙", title: "El Desempate con Ceros", text: "Rellena con ceros hasta que tengan el mismo largo: 0,50 le gana a 0,45. Más cifras no significa más grande." }] },
      eq: "",
    },
  ],
};
