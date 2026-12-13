// Metáfora: Medio Equilátero y Medio Cuadrado — 30° y 60° salen de medio triángulo equilátero; 45°, de medio cuadrado.
export default {
  id: "angulos-razones",
  title: "Ángulos a partir de razones",
  grade: "2° Medio",
  beats: [
    {
      say: "Truco para no memorizar los ángulos de treinta, cuarenta y cinco y sesenta grados: imagina partir un triángulo equilátero por la mitad como una escuadra; salen treinta y sesenta grados, y el cateto chico es la mitad de la hipotenusa, por eso seno de treinta y coseno de sesenta valen cero coma cinco. Luego parte un cuadrado por la diagonal como un sándwich triangular: salen cuarenta y cinco grados con dos catetos iguales, por eso tangente de cuarenta y cinco vale uno.",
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
      eq: "Medio equilátero: 30° · 60°  ·  Medio cuadrado: 45°",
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
      say: "Y si el dato es coseno de alfa igual a cero coma cinco, el medio equilátero te responde directo: alfa es sesenta grados. También sirve para hallar un lado: con un ángulo de sesenta grados y cateto adyacente dos, como adyacente partido en hipotenusa es cero coma cinco, la hipotenusa vale cuatro. Ojo con la trampa: nunca confundas seno con coseno; cero coma cinco es seno de treinta y coseno de sesenta, nunca coseno de treinta.",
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
      say: "Recuerda: medio equilátero y medio cuadrado. Treinta y sesenta grados salen de partir un equilátero, cuarenta y cinco grados de partir un cuadrado; así deduces sus razones sin calculadora, y los dos ángulos agudos siempre suman noventa grados.",
      visual: {
        type: "list",
        title: "Medio Equilátero y Medio Cuadrado",
        items: [
          "📐 Sin calculadora: sen 30° = cos 60° = 0,5  ·  tan 45° = 1.",
          "🔺 Medio equilátero: 30° y 60° · ◪ Medio cuadrado: 45°.",
          "➕ Los dos ángulos agudos siempre suman 90° (complementarios).",
          "⚠️ Trampa: no cruces sen y cos (0,5 es sen 30° y cos 60°, nunca cos 30°).",
        ],
      },
      eq: "",
    },
  ],
};
