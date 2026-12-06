// Metáfora: El Marcador del Azar — traduce cada resultado del azar a un número para contar sus probabilidades.
export default {
  id: "variable-aleatoria",
  title: "Variable aleatoria",
  grade: "2° Medio",
  beats: [
    {
      say: "Imagina un juego de monedas con un marcador electrónico en pantalla. Lanzas dos monedas y pueden salir cuatro resultados: cara cara, cara sello, sello cara o sello sello.",
      visual: { type: "lines", lines: ["CC   CS   SC   SS"] },
    },
    {
      say: "Una variable aleatoria es ese marcador del azar: traduce cada resultado a un número. Si equis cuenta las caras, cada lanzamiento recibe su puntaje: dos, uno, uno o cero.",
      visual: { type: "table", headers: ["Resultado", "CC", "CS", "SC", "SS"], rows: [["X (caras)", "2", "1", "1", "0"]] },
    },
    {
      say: "Ahora contamos sus probabilidades: equis vale uno en dos casos de cuatro, un medio; y vale cero o dos en un solo caso, un cuarto cada uno.",
      visual: { type: "table", headers: ["X", "0", "1", "2"], rows: [["P(X)", "1/4", "{{1/2}}", "1/4"]] },
    },
    {
      say: "Ojo con el error típico: los números del marcador no son igual de probables. Equis igual a uno sale el doble porque hay dos maneras de lograrlo: cara sello y sello cara.",
      visual: { type: "cards", items: [{ icon: "⚠️", title: "Cuenta las maneras", text: "X = 1 pasa de 2 maneras: CS y SC" }] },
    },
    {
      say: "Y el valor esperado es el promedio del marcador a la larga. En un dado, uno más dos más tres más cuatro más cinco más seis es veintiuno, dividido en seis: tres coma cinco.",
      visual: { type: "lines", lines: ["(1 + 2 + 3 + 4 + 5 + 6) ÷ 6", "= 21 ÷ 6 = {{3,5}}"] },
    },
    {
      say: "Recuerda el marcador del azar: la variable aleatoria traduce cada resultado a un número para contar sus probabilidades, y el valor esperado es su promedio a la larga.",
      visual: {
        type: "list",
        title: "El Marcador del Azar",
        items: ["🔢 Traduce cada resultado del azar a un número.", "✋ Cuenta cuántas maneras producen cada valor.", "📊 Valor esperado: el promedio a la larga."],
      },
    },
  ],
};
