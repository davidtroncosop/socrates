// Metáfora: Saltos con Media Vuelta — cada signo menos da media vuelta: dos medias vueltas te dejan mirando igual.
// recta numérica, y cada signo menos da una media vuelta de 180°.
export default {
  id: "enteros-mult",
  title: "Multiplicar y dividir enteros",
  grade: "8° Básico",
  beats: [
    {
      say: "Multiplicar es dar saltos iguales en la recta numérica. Tres por cuatro son tres saltos de cuatro hacia la derecha, mirando hacia adelante: llegas al doce.",
      visual: {
        type: "numberline",
        min: -14,
        max: 14,
        every: 2,
        arrows: [
          { from: 0, to: 4, label: "+4", color: "#047857", row: 0 },
          { from: 4, to: 8, label: "+4", color: "#047857", row: 1 },
          { from: 8, to: 12, label: "+4", color: "#047857", row: 0 },
        ],
        marker: 12,
      },
      eq: "3 · 4 = {{12}}",
    },
    {
      say: "Imagina el truco de la media vuelta como girar sobre tus talones: cada signo menos te da media vuelta de ciento ochenta grados. En menos cuatro por tres hay un solo signo menos: giras hacia la izquierda y tres saltos de cuatro te llevan al menos doce.",
      visual: {
        type: "numberline",
        min: -14,
        max: 14,
        every: 2,
        arrows: [
          { from: 0, to: -4, label: "−4", color: "#dc2626", row: 0 },
          { from: -4, to: -8, label: "−4", color: "#dc2626", row: 1 },
          { from: -8, to: -12, label: "−4", color: "#dc2626", row: 0 },
        ],
        marker: -12,
      },
      eq: "(−4) · 3 = {{−12}}",
    },
    {
      say: "¿Y con dos signos menos? Das dos medias vueltas seguidas y vuelves a quedar mirando al frente, hacia la derecha. Por eso menos cuatro por menos tres vuelve a dar doce positivo.",
      visual: {
        type: "numberline",
        min: -14,
        max: 14,
        every: 2,
        arrows: [
          { from: 0, to: 4, label: "2 medias vueltas", color: "#047857", row: 0 },
          { from: 4, to: 8, label: "+4", color: "#047857", row: 1 },
          { from: 8, to: 12, label: "+4", color: "#047857", row: 0 },
        ],
        marker: 12,
      },
      eq: "(−4) · (−3) = {{+12}}",
    },
    {
      say: "De esas medias vueltas nace la regla de los signos: signos iguales dan cero o dos vueltas y el resultado es positivo; signos distintos dan una vuelta y el resultado es negativo. Ojo con la trampa: nunca creas que menos por menos da menos, y tampoco uses esta regla en la suma, donde menos cuatro menos tres sigue siendo menos siete.",
      visual: {
        type: "cards",
        items: [
          { icon: "➕", title: "Signos iguales → (+)", text: "+ · + = +   y   − · − = + (0 o 2 medias vueltas)" },
          { icon: "📉", title: "Signos distintos → (−)", text: "+ · − = −   y   − · + = − (1 media vuelta)" },
        ],
      },
      eq: "",
    },
    {
      say: "Al dividir vale exactamente la misma regla, y con tres factores basta contar los signos menos: en menos dieciocho dividido en tres, signos distintos dan menos seis; en menos dos por menos cuatro por menos tres, tres medias vueltas dejan el signo negativo: menos veinticuatro.",
      visual: {
        type: "lines",
        lines: ["(−18) ÷ 3 = {{−6}}   (1 signo menos)", "(−2) · (−4) · (−3) = {{−24}}   (3 signos menos)"],
      },
      eq: "",
    },
    {
      say: "Recuerda los saltos con media vuelta: multiplicar es dar saltos iguales, y cada signo menos es una media vuelta. Una cantidad par de medias vueltas te deja mirando al frente, positivo; impar, negativo.",
      visual: {
        type: "list",
        title: "Saltos con Media Vuelta",
        items: [
          "✖️ Primero multiplica o divide los números sin signo.",
          "🧭 Cada signo menos da una media vuelta de 180°.",
          "➕ Cantidad par de signos menos (signos iguales) → positivo.",
          "➗ Cantidad impar de signos menos (signos distintos) → negativo.",
          "⚠️ Cuidado: menos por menos da más solo al multiplicar o dividir, nunca al sumar.",
        ],
      },
      eq: "",
    },
  ],
};
