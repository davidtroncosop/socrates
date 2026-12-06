// Metáfora: El Trío 30°–45°–60° — memoriza los ángulos notables 30°, 45° y 60° sin calculadora: los dos ángulos agudos siempre suman 90°.
export default {
  id: "angulos-razones",
  title: "Ángulos a partir de razones",
  grade: "2° Medio",
  beats: [
    {
      say: "No necesitas calculadora para reconocer los ángulos más famosos de la trigonometría. Con el trío treinta, cuarenta y cinco y sesenta grados te sabes de memoria sus razones clave: seno de treinta y coseno de sesenta valen cero coma cinco, y tangente de cuarenta y cinco vale uno.",
      visual: {
        type: "table",
        width: 1120,
        headers: ["Ángulo", "sen", "cos", "tan"],
        rows: [
          ["30°", "{{0,5}}", "√3 / 2", "1 / √3"],
          ["45°", "√2 / 2", "√2 / 2", "{{1}}"],
          ["60°", "√3 / 2", "{{0,5}}", "√3"],
        ],
      },
      eq: "El Trío: 30° · 45° · 60°",
    },
    {
      say: "Si en un triángulo rectángulo conoces el cateto opuesto nueve y la hipotenusa dieciocho, divides opuesto en hipotenusa: nueve dieciochoavos es cero coma cinco. Como seno de treinta grados es cero coma cinco, el ángulo alfa mide treinta grados al instante.",
      visual: {
        type: "triangle",
        a: 6,
        b: 10,
        c: 12,
        show: ["tri"],
        labels: { a: "opuesto = 9", b: "adyacente", c: "hip = 18" },
      },
      eq: "sen α = 9/18 = 0,5  ⇒  α = {{30°}}",
    },
    {
      say: "Y si el dato es coseno de alfa igual a cero coma cinco, el trío te responde directo: alfa es sesenta grados. También sirve para hallar un lado: con un ángulo de sesenta grados y cateto adyacente dos, como adyacente partido en hipotenusa es cero coma cinco, la hipotenusa vale cuatro.",
      visual: {
        type: "lines",
        lines: [
          "cos α = 0,5  ⇒  α = {{60°}}",
          "cos 60° = adyacente ÷ hipotenusa = 0,5",
          "Si adyacente = 2  ⇒  hipotenusa = {{4}}",
        ],
      },
      eq: "cos 60° = 0,5  ⇒  hip = {{4}}",
    },
    {
      say: "Además, los dos ángulos agudos de un triángulo rectángulo son complementarios: siempre suman noventa grados. Por eso treinta y sesenta se cruzan entre seno y coseno, y si un agudo mide veinticinco grados, el otro mide sesenta y cinco.",
      visual: {
        type: "angles",
        kind: "tri",
        a: 30,
        b: 90,
        labels: ["30°", "90°", "60°"],
      },
      eq: "α + β = {{90°}}",
    },
    {
      say: "Recuerda el trío treinta, cuarenta y cinco y sesenta grados: memoriza sus razones clave para reconocer el ángulo sin calculadora, y nunca olvides que los dos ángulos agudos de un triángulo rectángulo siempre suman noventa grados.",
      visual: {
        type: "list",
        title: "El Trío 30°–45°–60°",
        items: [
          "📐 Sin calculadora: sen 30° = cos 60° = 0,5  ·  tan 45° = 1.",
          "🔍 Divide dos lados con SOH-CAH-TOA para reconocer 30°, 45° o 60°.",
          "➕ Los dos ángulos agudos siempre suman 90° (complementarios).",
        ],
      },
      eq: "",
    },
  ],
};
