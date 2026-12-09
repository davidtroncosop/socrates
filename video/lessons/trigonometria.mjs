// Metáfora: La Sombra que No Cambia con el Zoom — con el mismo ángulo, opuesto ÷ hipotenusa es igual en cualquier tamaño.
// ángulo son ampliaciones uno del otro, así que sus razones de lados son iguales.
const tri = (a, b, c, labels) => ({ type: "triangle", a, b, c, show: ["tri"], labels });

export default {
  id: "trigonometria",
  title: "Seno, coseno y tangente",
  grade: "2° Medio",
  beats: [
    {
      say: "Un triángulo rectángulo de lados nueve, doce y quince. Ponte en el ángulo que está frente al lado nueve: desde ahí, el nueve es el cateto opuesto, el doce el adyacente y el quince, el más largo, la hipotenusa.",
      visual: tri(9, 12, 15, { a: "opuesto 9", b: "adyacente 12", c: "hipotenusa 15" }),
    },
    {
      say: "Ahora haz zoom: un triángulo con el mismo ángulo, pero más grande, de lados doce, dieciséis y veinte. Es una ampliación del primero, como una sombra que crece sin cambiar de forma.",
      visual: tri(12, 16, 20, { a: "opuesto 12", b: "adyacente 16", c: "hipotenusa 20" }),
    },
    {
      say: "Compara opuesto dividido en hipotenusa: nueve quinceavos es cero coma seis, y doce veinteavos también es cero coma seis. El tamaño cambió, la razón no. Esa razón depende solo del ángulo, y se llama seno.",
      visual: { type: "table", headers: ["Triángulo", "opuesto ÷ hipotenusa"], rows: [["9 · 12 · 15", "9/15 = 0,6"], ["12 · 16 · 20", "12/20 = 0,6"]] },
      eq: "sen α = opuesto ÷ hipotenusa = {{0,6}}",
    },
    {
      say: "Lo mismo pasa con las otras razones. El coseno es adyacente dividido en hipotenusa: doce quinceavos, cero coma ocho. Y la tangente es opuesto dividido en adyacente: nueve doceavos, cero coma setenta y cinco.",
      visual: { type: "table", headers: ["Razón", "Lados", "Valor"], rows: [["sen", "9/15", "0,6"], ["cos", "12/15", "0,8"], ["tan", "9/12", "0,75"]] },
    },
    {
      say: "No hace falta memorizar una sigla: como la razón no cambia con el zoom, basta mirar desde tu ángulo. Seno, opuesto sobre hipotenusa; coseno, adyacente sobre hipotenusa; tangente, opuesto sobre adyacente.",
      visual: { type: "steps", title: "Las tres razones", steps: ["S = O / H", "C = A / H", "T = O / A"] },
    },
    {
      say: "Como la razón depende solo del ángulo, sirve para medir sin subir. Una escalera de ocho metros forma treinta grados con el suelo. Seno de treinta es cero coma cinco: la altura es ocho por cero coma cinco, cuatro metros.",
      visual: tri(4, 7, 8, { a: "altura ?", b: "", c: "escalera 8 m" }),
      eq: "8 · sen 30° = 8 · 0,5 = {{4 m}}",
    },
    {
      say: "Recuerda la sombra que no cambia con el zoom: con el mismo ángulo, las razones de los lados son las mismas en cualquier tamaño. Identifica opuesto, adyacente e hipotenusa desde tu ángulo, y divide.",
      visual: {
        type: "list",
        title: "La Sombra que No Cambia con el Zoom",
        items: ["🔍 Mismo ángulo, misma razón, sin importar el tamaño.", "👀 Nombra los lados desde tu ángulo.", "📐 Seno = op ÷ hip · Coseno = ady ÷ hip · Tangente = op ÷ ady.", "🪜 Lado = hipotenusa · seno."],
      },
    },
  ],
};
