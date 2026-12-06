// Metáfora: La Fila de Factores — con igual base, multiplicar junta filas (suma exponentes) y dividir los resta.
const sheets = (count, label) => ({ type: "tokens", size: 110, groups: [{ paper: true, count, label, cols: Math.min(count, 4) }] });

export default {
  id: "potencias",
  title: "Potencias y propiedades de exponentes",
  grade: "8° Básico",
  beats: [
    {
      say: "Imagina una máquina duplicadora que arma una fila de factores iguales: cada vez que la usas, multiplica tus hojas por dos. Empiezas con una hoja.",
      visual: { type: "cards", items: [{ icon: "🖨️", title: "La Fila de Factores", text: "Cada uso agrega un 2 a la fila de multiplicaciones" }] },
    },
    { say: "La usas una vez: dos hojas.", visual: sheets(2, "una vez: 2") },
    { say: "Dos veces: dos por dos, cuatro hojas.", visual: sheets(4, "dos veces: 2 · 2 = 4") },
    {
      say: "Tres veces: una fila de tres doses multiplicados da ocho hojas. Eso es dos elevado a tres: la base dos es el factor que se repite, y el exponente tres cuenta cuántos van en la fila. Ojo: no es dos por tres.",
      visual: sheets(8, "tres veces: 2 · 2 · 2 = 8"),
      eq: "2³ = 8",
    },
    {
      say: "Si multiplicas dos al cubo por dos al cuadrado, juntas una fila de tres doses con otra de dos doses: quedan cinco doses en la fila. Por eso, con igual base, multiplicar suma exponentes.",
      visual: { type: "lines", lines: ["2³ · 2² = (2 · 2 · 2) · (2 · 2)", "= 2⁵ = 32"] },
      eq: "",
    },
    {
      say: "¿Y al dividir potencias de igual base? Cada factor igual arriba y abajo se cancela y acorta la fila.",
      visual: { type: "cards", items: [{ icon: "↩️", title: "Dividir acorta la fila", text: "Cada división por la base tacha un factor igual" }] },
    },
    {
      say: "En tres a la cuatro dividido en tres al cuadrado, de una fila de cuatro treses tachas dos: quedan dos, tres al cuadrado igual nueve. Por eso dividir resta exponentes.",
      visual: { type: "lines", lines: ["3⁴ ÷ 3² = (~~3 · 3~~ · 3 · 3) ÷ (~~3 · 3~~)", "= 3² = 9"] },
    },
    {
      say: "¿Y una potencia de potencia? Dos al cuadrado elevado al cubo repite tres veces una fila de dos doses: dos por tres, seis doses en total. Los exponentes se multiplican: dos a la seis, sesenta y cuatro.",
      visual: { type: "lines", lines: ["(2²)³ = 2² · 2² · 2²", "= 2⁶ = 64"] },
    },
    {
      say: "Recuerda la fila de factores: con igual base, multiplicar junta filas sumando exponentes, dividir tacha factores restando exponentes, y potencia de potencia multiplica los exponentes.",
      visual: {
        type: "list",
        title: "La Fila de Factores",
        items: ["✖️ Multiplicar igual base: junta filas (suma exponentes).", "➗ Dividir igual base: tacha factores (resta exponentes).", "🔁 Potencia de potencia: multiplica los exponentes."],
      },
    },
  ],
};
