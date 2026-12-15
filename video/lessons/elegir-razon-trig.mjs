// Metáfora: Las Dos Etiquetas del Triángulo — marca el dato y la incógnita: esas dos etiquetas eligen sen, cos o tan.
export default {
  id: "elegir-razon-trig",
  title: "¿Seno, coseno o tangente?",
  grade: "2° Medio",
  beats: [
    {
      say: "Elegir la razón trigonométrica correcta es el paso que decide si un problema sale bien o se tranca. Imagina poner dos etiquetas en el triángulo: párate en el ángulo conocido, nombra opuesto, adyacente e hipotenusa, y tacha el tercer lado que no tiene ni dato ni incógnita.",
      visual: {
        type: "triangle",
        a: 6,
        b: 10,
        c: 11.7,
        show: ["tri"],
        labels: { a: "O (enfrente)", b: "A (al lado)", c: "H (más largo)" },
      },
      eq: "1° Etiqueta O, A, H  ·  2° Tacha el lado vacío",
    },
    {
      say: "Solo te quedan dos etiquetas vivas, y la palabra SOH CAH TOA elige sola la fórmula: si quedan opuesto e hipotenusa usas seno; si quedan adyacente e hipotenusa usas coseno; y si no aparece la hipotenusa porque quedan opuesto y adyacente, usas tangente.",
      visual: {
        type: "table",
        width: 1120,
        headers: ["Etiquetas vivas", "Razón", "Fórmula"],
        rows: [
          ["Opuesto (O) + Hipotenusa (H)", "{{Seno}}", "sen = O ÷ H"],
          ["Adyacente (A) + Hipotenusa (H)", "{{Coseno}}", "cos = A ÷ H"],
          ["Opuesto (O) + Adyacente (A)", "{{Tangente}}", "tan = O ÷ A"],
        ],
      },
      eq: "SOH  ·  CAH  ·  TOA",
    },
    {
      say: "Probémoslo con una rampa de catorce metros inclinada treinta grados, donde buscas la altura. Aunque te den las tres razones del ángulo, tú miras tus dos etiquetas: la rampa es hipotenusa y la altura es opuesto; el suelo está vacío, así que se tacha. Con O y H eliges seno: catorce por cero coma cinco da siete metros.",
      visual: {
        type: "triangle",
        a: 7,
        b: 12,
        c: 14,
        show: ["tri"],
        labels: { a: "O = ?", b: "✕ (vacío)", c: "H = 14 m" },
      },
      eq: "O y H → sen 30° = 0,5  ⇒  h = 14 · 0,5 = {{7 m}}",
    },
    {
      say: "Ahora otro caso: un farol proyecta una sombra de once metros en el suelo y buscas su altura, con tangente igual a dos. Aquí la hipotenusa está vacía, así que la tachas. Quedan opuesto y adyacente: eso es TOA, tangente. Altura igual a once por dos, veintidós metros.",
      visual: {
        type: "lines",
        lines: [
          "Dato: sombra (A = 11 m)  ·  Incógnita: altura (O = ?)",
          "Hipotenusa vacía → se tacha  ⇒  quedan O y A",
          "tan = O ÷ A = 2  ⇒  O = 11 · 2 = {{22 m}}",
        ],
      },
      eq: "O y A → tan = 2  ⇒  altura = {{22 m}}",
    },
    {
      say: "Ojo con la trampa clásica: si el ángulo está en la esquina de arriba, el lado que queda enfrente ahora es el suelo, no la pared. Y si la incógnita cae en el denominador, como cuando buscas la hipotenusa, recuerda despejar dividiendo en vez de multiplicar.",
      visual: {
        type: "cards",
        items: [
          { icon: "👀", title: "Trampa 1 · Ángulo", text: "Opuesto y adyacente dependen siempre del ángulo donde te paras." },
          { icon: "➗", title: "Trampa 2 · Despeje", text: "Si la incógnita va abajo (H o A), despejas dividiendo." },
        ],
      },
      eq: "cos β = A ÷ H  ⇒  H = A ÷ cos β",
    },
    {
      say: "Recuerda las dos etiquetas del triángulo: párate en tu ángulo, tacha el lado que no participa y deja que SOH CAH TOA elija por ti entre seno, coseno y tangente.",
      visual: {
        type: "list",
        title: "Las Dos Etiquetas del Triángulo",
        items: [
          "🏷️ Nombra O, A y H mirando siempre desde el ángulo dado.",
          "✂️ Tacha el lado que no tiene dato ni incógnita.",
          "🎯 O y H → seno · A y H → coseno · O y A → tangente.",
          "⚠️ Si la incógnita queda abajo en la fracción, despeja dividiendo.",
        ],
      },
      eq: "",
    },
  ],
};
