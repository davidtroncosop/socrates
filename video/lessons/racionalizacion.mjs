// Metáfora: Limpiar la Raíz del Piso — multiplica arriba y abajo por el disfraz de 1 que borra la raíz de abajo.
export default {
  id: "racionalizacion",
  title: "Racionalización de denominadores",
  grade: "2° Medio",
  beats: [
    {
      say: "Racionalizar una fracción significa quitar las raíces del denominador sin cambiar su valor. Para lograrlo usamos un disfraz de uno: multiplicamos arriba y abajo por la misma expresión, porque multiplicar por uno deja intacto el número pero limpia el piso de abajo.",
      visual: {
        type: "cards",
        items: [
          { icon: "🧹", title: "Objetivo", text: "Dejar un número entero limpio en el denominador" },
          { icon: "🎭", title: "Disfraz de 1", text: "Multiplicar por √b / √b vale exactamente 1" },
        ],
      },
      eq: "√b / √b = 1",
    },
    {
      say: "Mira el caso simple con una sola raíz abajo: ocho dividido en raíz de dos. Multiplicamos arriba y abajo por raíz de dos. Abajo, raíz de dos por raíz de dos da dos limpio; luego simplificamos ocho dividido en dos y queda cuatro raíz de dos.",
      visual: {
        type: "machine",
        input: "8 / √2",
        ops: [
          { tag: "disfraz de 1", name: "· √2 / √2", out: "8√2 / 2" },
          { tag: "simplifica", name: "8 ÷ 2", out: "4√2" },
        ],
        label: "√2 · √2 = 2 sin raíz",
      },
      eq: "8 / √2 = 8√2 / 2 = {{4√2}}",
    },
    {
      say: "Cuando abajo hay una suma o resta de raíces, como diez dividido en raíz de ocho menos raíz de tres, multiplicar por una sola raíz no la borra. Usamos el conjugado, cambiando solo el signo del medio: raíz de ocho más raíz de tres.",
      visual: {
        type: "table",
        width: 1120,
        headers: ["Denominador", "Conjugado", "Resultado abajo"],
        rows: [
          ["√a − √b", "√a + √b", "{{a − b}}"],
          ["√a + √b", "√a − √b", "{{a − b}}"],
        ],
      },
      eq: "(√a − √b)(√a + √b) = {{a − b}}",
    },
    {
      say: "Al aplicar suma por su diferencia en diez sobre raíz de ocho menos raíz de tres, abajo queda ocho menos tres, que es cinco. Simplificamos diez dividido en cinco y el resultado es dos por raíz de ocho más raíz de tres.",
      visual: {
        type: "lines",
        lines: [
          "10 / (√8 − √3) · (√8 + √3) / (√8 + √3)",
          "= 10(√8 + √3) / (8 − 3)",
          "= 10(√8 + √3) / 5 = {{2(√8 + √3)}}",
        ],
      },
      eq: "10 ÷ 5 = {{2(√8 + √3)}}",
    },
    {
      say: "Ojo con la trampa clásica: con el conjugado, abajo siempre queda una resta de los números de adentro, nunca una suma. Y no olvides simplificar al final el número de afuera con el entero que quedó abajo.",
      visual: {
        type: "cards",
        items: [
          { icon: "⚠️", title: "Trampa 1 · Signo", text: "(√a + √b)(√a − √b) siempre es a − b, nunca a + b." },
          { icon: "✂️", title: "Trampa 2 · Simplificar", text: "Divide el coeficiente de arriba por el entero de abajo." },
        ],
      },
      eq: "a − b siempre con resta",
    },
    {
      say: "Recuerda limpiar la raíz del piso: con una raíz sola multiplica arriba y abajo por esa misma raíz; con una suma o resta de raíces usa su conjugado para activar suma por su diferencia y simplifica al final.",
      visual: {
        type: "list",
        title: "Limpiar la Raíz del Piso",
        items: [
          "🧹 Raíz sola √b: multiplica arriba y abajo por √b.",
          "🔁 Suma o resta √a ± √b: multiplica por el conjugado √a ∓ √b.",
          "➖ Abajo siempre queda a − b sin raíces.",
          "✂️ Simplifica el número de arriba con el denominador final.",
        ],
      },
      eq: "",
    },
  ],
};
