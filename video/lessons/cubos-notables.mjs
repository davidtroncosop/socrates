// Metáfora: El Cubo en Ocho Bloques — un cubo partido en 8 bloques (1, 3, 3, 1) y suma o diferencia de cubos.
export default {
  id: "cubos-notables",
  title: "Cubos notables y factorización",
  grade: "1° Medio",
  beats: [
    {
      say: "Un cubo de binomio como a más b al cubo representa un cubo de lado a más b partido en ocho bloques: un cubo grande a al cubo, tres bloques de a cuadrado b, tres bloques de a b cuadrado y un cubo chico b al cubo. Por eso los coeficientes siempre son uno, tres, tres, uno.",
      visual: {
        type: "bar",
        total: "(a + b)³ = 8 bloques (1 + 3 + 3 + 1)",
        parts: 8,
        filled: 8,
        partLabel: "bloque",
        caption: "1 de a³ · 3 de a²b · 3 de ab² · 1 de b³",
      },
      eq: "(a + b)³ = a³ + 3a²b + 3ab² + b³",
    },
    {
      say: "Veámoslo con x más tres al cubo: el primer término es x al cubo; luego tres por x cuadrado por tres da nueve x cuadrado; después tres por x por tres al cuadrado da veintisiete x; y al final tres al cubo, veintisiete.",
      visual: {
        type: "lines",
        lines: [
          "(x + 3)³ = x³ + 3·x²·3 + 3·x·3² + 3³",
          "= x³ + {{9}}x² + {{27}}x + 27",
        ],
      },
      eq: "(x + 3)³ = x³ + 9x² + 27x + 27",
    },
    {
      say: "La otra herramienta clave es factorizar una suma o diferencia de cubos: a al cubo más b al cubo se parte en a más b por a cuadrado menos a b más b cuadrado. Por ejemplo, x al cubo más mil, como mil es diez al cubo, se factoriza como x más diez por x cuadrado menos diez x más cien.",
      visual: {
        type: "lines",
        lines: [
          "a³ + b³ = (a + b)(a² − ab + b²)",
          "a³ − b³ = (a − b)(a² + ab + b²)",
          "x³ + 1.000 = (x + 10)(x² − {{10}}x + {{100}})",
        ],
      },
      eq: "x³ + 10³ = (x + 10)(x² − 10x + 100)",
    },
    {
      say: "Ojo con dos trampas muy frecuentes: primera, el cubo de un binomio nunca es solo a al cubo más b al cubo, porque te comes los seis bloques intermedios. Segunda, al factorizar suma o diferencia de cubos, el término del medio es solo a por b, sin multiplicar por dos.",
      visual: {
        type: "cards",
        items: [
          { icon: "🚫", title: "Trampa 1 · Bloques", text: "(a + b)³ ≠ a³ + b³ (faltan 3a²b y 3ab²)." },
          { icon: "⚠️", title: "Trampa 2 · Sin el 2", text: "En a³ ± b³, el medio es ∓ab, nunca 2ab." },
        ],
      },
      eq: "Mismo signo · Opuesto · Siempre +",
    },
    {
      say: "Recuerda el cubo en ocho bloques: para el cubo de binomio usa el patrón uno, tres, tres, uno; y para factorizar suma o diferencia de cubos conserva el signo en el primer paréntesis, inviértelo en el término medio sin el dos y termina siempre positivo.",
      visual: {
        type: "list",
        title: "El Cubo en Ocho Bloques",
        items: [
          "🧊 (a ± b)³ = a³ ± 3a²b + 3ab² ± b³ (1 · 3 · 3 · 1).",
          "➕ a³ + b³ = (a + b)(a² − ab + b²).",
          "➖ a³ − b³ = (a − b)(a² + ab + b²).",
          "⚠️ En la factorización de cubos el término central NO lleva 2.",
        ],
      },
      eq: "",
    },
  ],
};
