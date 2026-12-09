// Metáfora: Un solo idioma y paquetes cerrados — primero todo a fracciones
// del mismo tamaño; después el orden de siempre, con la potencia como paquete.
export default {
  id: "racionales-operatoria",
  title: "Operaciones con números racionales",
  grade: "1° Medio",
  beats: [
    {
      say: "Cero coma setenta y cinco más un sexto. Hay un decimal y una fracción: hablan idiomas distintos. Primero, todo al mismo idioma: cero coma setenta y cinco son tres cuartos.",
      visual: { type: "lines", lines: ["0,75 + 1/6", "= 3/4 + 1/6"] },
    },
    {
      say: "Ahora, trozos del mismo tamaño. Cuartos y sextos caben en doceavos: tres cuartos son nueve doceavos y un sexto, dos doceavos. Juntos, once doceavos.",
      visual: { type: "bar", total: "1 entero = 12 doceavos", parts: 12, filled: 11, partLabel: "1/12", caption: "9/12 + 2/12 = 11/12" },
      eq: "3/4 + 1/6 = 9/12 + 2/12 = {{11/12}}",
    },
    {
      say: "Cuando hay varias operaciones, se respeta el orden de siempre: primero las cajas y las potencias, después multiplicar y dividir, y al final sumar y restar. En dos quintos más tres quintos por un tercio, primero la multiplicación: un tercio de tres quintos es un quinto. Después la suma: tres quintos.",
      visual: { type: "bar", total: "1 entero", parts: 5, filled: 3, partLabel: "1/5", caption: "2/5 + 1/5 = 3/5" },
      eq: "2/5 + 3/5 · 1/3 = 2/5 + 1/5 = {{3/5}}",
    },
    {
      say: "Con potencias, primero la potencia: es un paquete cerrado. Un tercio al cuadrado es un cuadrado de lado un tercio: de las nueve casillas del cuadrado completo, pinta una. Es un noveno.",
      visual: { type: "shape", kind: "rect", base: 3, height: 3, grid: true, labels: { base: "1/3 + 1/3 + 1/3", height: "1" } },
      eq: "(1/3)² = 1/3 · 1/3 = {{1/9}}",
    },
    {
      say: "Ojo: elevar al cuadrado no es multiplicar por dos. Un tercio al cuadrado es un noveno, mucho más chico; no son dos tercios.",
      visual: { type: "cards", items: [{ icon: "⚠️", title: "(1/3)² ≠ 2/3", text: "Es 1/3 · 1/3 = 1/9" }] },
    },
    {
      say: "Recuerda: pasa todo al mismo idioma, usa trozos del mismo tamaño, respeta el orden de las operaciones y trata la potencia como un paquete cerrado.",
      visual: {
        type: "list",
        title: "El Idioma Común",
        items: ["🗣️ Decimales a fracción: 0,75 = 3/4.", "🧩 Trozos del mismo tamaño para sumar.", "📋 Orden: cajas y potencias, × ÷, + −.", "📦 La potencia primero: (1/3)² = 1/9."],
      },
    },
  ],
};
