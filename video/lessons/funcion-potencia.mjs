// Metáfora: La Galería de Curvas — exponente par hace U simétrica; impar hace S; negativo nunca toca el 0.
export default {
  id: "funcion-potencia",
  title: "Función potencia",
  grade: "4° Medio",
  beats: [
    {
      say: "Una función potencia es una función de la forma f de equis igual a por equis elevado a ene, donde el exponente decide la forma de la curva. Imagina recorrer una galería de cuadros: el primero tiene exponente par, como equis al cuadrado, que dibuja una U perfecta.",
      visual: { type: "curve", f: { kind: "pow", n: 2 }, window: [-3, 3, -1, 9], points: [[-2, 4, "(−2, 4)"], [2, 4, "(2, 4)"]] },
      eq: "f(x) = x²",
    },
    {
      say: "Con exponente par, menos dos y dos dan lo mismo: cuatro. Por eso la U es totalmente simétrica, como un espejo en el eje y.",
      eq: "(−2)² = 2² = 4",
    },
    {
      say: "En la segunda sala de la galería está el exponente impar, como equis al cubo: dibuja una ese porque conserva el signo, y menos dos al cubo sigue siendo menos ocho.",
      visual: { type: "curve", f: { kind: "pow", n: 3 }, window: [-2.5, 2.5, -10, 10], points: [[2, 8, "(2, 8)"], [-2, -8, "(−2, −8)"]] },
      eq: "(−2)³ = −8",
    },
    {
      say: "Y en la tercera sala, el exponente negativo, como ocho dividido en equis: la curva se acerca a los ejes sin tocar nunca el cero, porque no se puede dividir por cero.",
      visual: { type: "curve", f: { kind: "inv", k: 8 }, window: [-8, 8, -8, 8], points: [[2, 4, "(2, 4)"], [4, 2, "(4, 2)"]] },
      eq: "f(x) = 8/x",
    },
    {
      say: "Al evaluar, ojo con el orden: primero la potencia y después multiplicas. En dos por equis al cubo con equis igual dos, dos al cubo es ocho, por dos da dieciséis, no sesenta y cuatro.",
      visual: { type: "lines", lines: ["f(x) = 2x³", "f(2) = 2 · [[8]] = {{16}}"] },
      eq: "",
    },
    {
      say: "Recuerda la galería de curvas: exponente par dibuja una U simétrica, exponente impar dibuja una ese que conserva el signo, y exponente negativo se acerca a los ejes pero nunca toca el cero.",
      visual: {
        type: "list",
        title: "La Galería de Curvas",
        items: ["🖼️ Par: curva en U simétrica.", "〰️ Impar: curva en S, conserva el signo.", "🚫 Negativo: nunca toca el 0."],
      },
    },
  ],
};
