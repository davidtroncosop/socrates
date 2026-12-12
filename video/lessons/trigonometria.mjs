// Metáfora: La Sombra que No Cambia con el Zoom + SOH-CAH-TOA — mismo ángulo, misma razón en cualquier tamaño.
const tri = (a, b, c, labels) => ({ type: "triangle", a, b, c, show: ["tri"], labels });

export default {
  id: "trigonometria",
  title: "Seno, coseno y tangente",
  grade: "2° Medio",
  beats: [
    {
      say: "Las razones trigonométricas comparan dos lados de un triángulo rectángulo mirando desde un ángulo agudo. Párate en tu ángulo: el lado que está al frente es el cateto opuesto, el que toca tu ángulo es el adyacente, y el lado más largo frente al ángulo recto es la hipotenusa.",
      visual: tri(9, 12, 15, { a: "opuesto 9", b: "adyacente 12", c: "hipotenusa 15" }),
    },
    {
      say: "Ahora haz zoom: un triángulo con el mismo ángulo pero más grande, de lados doce, dieciséis y veinte. Es como una sombra que crece sin cambiar de forma.",
      visual: tri(12, 16, 20, { a: "opuesto 12", b: "adyacente 16", c: "hipotenusa 20" }),
    },
    {
      say: "Divide opuesto en hipotenusa: nueve quinceavos es cero coma seis, y doce veinteavos también es cero coma seis. El tamaño cambió, pero la razón no: esa razón depende solo del ángulo y se llama seno.",
      visual: { type: "table", headers: ["Triángulo", "opuesto ÷ hipotenusa"], rows: [["9 · 12 · 15", "9/15 = 0,6"], ["12 · 16 · 20", "12/20 = 0,6"]] },
      eq: "sen α = opuesto ÷ hipotenusa = {{0,6}}",
    },
    {
      say: "Lo mismo ocurre con las otras dos razones: el coseno es adyacente dividido en hipotenusa, cero coma ocho; y la tangente es opuesto dividido en adyacente, cero coma setenta y cinco.",
      visual: { type: "table", headers: ["Razón", "Lados", "Valor"], rows: [["sen", "9/15", "0,6"], ["cos", "12/15", "0,8"], ["tan", "9/12", "0,75"]] },
    },
    {
      say: "Para no olvidar jamás cuál divide a cuál en una prueba, guarda la palabra mágica SOH CAH TOA: Seno es Opuesto sobre Hipotenusa, Coseno es Adyacente sobre Hipotenusa, y Tangente es Opuesto sobre Adyacente. Ojo: si cambias de esquina en el triángulo, el opuesto y el adyacente se intercambian.",
      visual: {
        type: "steps",
        title: "SOH · CAH · TOA",
        steps: ["SOH → Sen = Op / Hip", "CAH → Cos = Ady / Hip", "TOA → Tan = Op / Ady"],
      },
      eq: "⚠️ Nombra Op y Ady siempre desde TU ángulo",
    },
    {
      say: "Como la razón depende solo del ángulo, sirve para medir alturas sin subir. Una escalera de ocho metros forma treinta grados con el suelo. Seno de treinta es cero coma cinco: la altura es ocho por cero coma cinco, cuatro metros.",
      visual: tri(4, 7, 8, { a: "altura ?", b: "", c: "escalera 8 m" }),
      eq: "8 · sen 30° = 8 · 0,5 = {{4 m}}",
    },
    {
      say: "Recuerda la sombra que no cambia con el zoom y el truco SOH CAH TOA: primero párate en tu ángulo para nombrar opuesto, adyacente e hipotenusa, y luego aplica Seno Op sobre Hip, Coseno Ady sobre Hip y Tangente Op sobre Ady.",
      visual: {
        type: "list",
        title: "La Sombra que No Cambia con el Zoom",
        items: [
          "🔍 Mismo ángulo, misma razón, sin importar el tamaño.",
          "🧠 SOH-CAH-TOA: Sen = Op/Hip · Cos = Ady/Hip · Tan = Op/Ady.",
          "⚠️ La hipotenusa es fija (la más larga), pero Op y Ady cambian según el ángulo.",
        ],
      },
    },
  ],
};
