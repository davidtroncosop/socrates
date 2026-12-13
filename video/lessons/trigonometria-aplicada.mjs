// Metáfora: El Topógrafo con Láser — mide el ángulo y la distancia al pie, y la tangente te da la altura.
export default {
  id: "trigonometria-aplicada",
  title: "Trigonometría aplicada",
  grade: "2° Medio",
  beats: [
    {
      say: "¿Cómo mide un topógrafo la altura de una torre sin subirse a ella? Apunta un láser a la cima: la distancia horizontal, la altura vertical y el rayo láser arman un triángulo rectángulo.",
      visual: {
        type: "triangle",
        a: 18,
        b: 12,
        c: 21.6,
        show: ["tri"],
        labels: { a: "altura = ?", b: "distancia = 12 m", c: "rayo láser" },
      },
      eq: "tan(α) = opuesto ÷ adyacente",
    },
    {
      say: "Si está a doce metros del pie y la tangente del ángulo de elevación vale uno coma cinco, la altura es simplemente uno coma cinco por doce: dieciocho metros.",
      visual: {
        type: "lines",
        lines: [
          "tan(α) = altura ÷ 12 = 1,5",
          "altura = 1,5 · 12 = {{18 m}}",
        ],
      },
      eq: "altura = 1,5 · 12 = {{18 m}}",
    },
    {
      say: "¿Cómo saber cuál razón elegir? Usa el truco SOH-CAH-TOA como una canción: SOH, seno es opuesto partido por hipotenusa; CAH, coseno es adyacente partido por hipotenusa; y TOA, tangente es opuesto partido por adyacente.",
      visual: {
        type: "cards",
        items: [
          { icon: "📐", title: "SOH · CAH · TOA", text: "sen = O/H  ·  cos = A/H  ·  tan = O/A" },
        ],
      },
      eq: "",
    },
    {
      say: "Por ejemplo, en una rampa de catorce metros inclinada treinta grados, conocemos la hipotenusa y buscamos la altura opuesta. Usamos seno de treinta grados, que es cero coma cinco: catorce por cero coma cinco da siete metros. Ojo con la trampa: nunca confundas el cateto opuesto con el adyacente respecto del ángulo, ni olvides revisar si el despeje multiplica o divide.",
      visual: {
        type: "triangle",
        a: 7,
        b: 12,
        c: 14,
        show: ["tri"],
        labels: { a: "h = 7 m", b: "suelo", c: "rampa = 14 m" },
      },
      eq: "h = 14 · sen(30°) = 14 · 0,5 = {{7 m}}",
    },
    {
      say: "Recuerda al topógrafo con láser: dibuja el triángulo rectángulo, ubica qué lado es opuesto, adyacente o hipotenusa, elige seno, coseno o tangente y despeja.",
      visual: {
        type: "list",
        title: "El Topógrafo con Láser",
        items: [
          "📐 Elevación (mirar arriba) y depresión (mirar abajo) arman el triángulo.",
          "🎯 Elige según tus datos: O y H → sen; A y H → cos; O y A → tan.",
          "⚙️ Despeja el lado desconocido multiplicando o dividiendo.",
          "⚠️ Ojo con la trampa: no confundas opuesto con adyacente; usa siempre SOH-CAH-TOA.",
        ],
      },
      eq: "",
    },
  ],
};
