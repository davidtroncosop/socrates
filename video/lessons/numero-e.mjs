// Metáfora: El Techo del Interés Infinito — repartir el interés en más pagos crece cada vez menos: el techo es e.
// seguido hace crecer la barra, pero nunca explota: choca contra un techo, e.
const banco = (n) => ({
  type: "bars",
  ymax: 3,
  ystep: 0.5,
  bars: [
    { label: "1 pago", values: [2] },
    { label: "2 pagos", values: [2.25] },
    { label: "12 pagos", values: [2.613] },
    { label: "365 pagos", values: [2.715] },
  ].slice(0, n),
});

export default {
  id: "numero-e",
  title: "El número e y el logaritmo natural",
  grade: "3° Medio",
  beats: [
    {
      say: "El número e es una constante matemática cercana a dos coma siete uno ocho que representa el límite del crecimiento continuo. Imagina un banco muy generoso: paga cien por ciento de interés al año, así que un peso se convierte en dos.",
      visual: banco(1),
    },
    {
      say: "Si paga en dos mitades, cincuenta por ciento cada semestre, el interés del primer semestre también gana interés: la barra sube un poco más.",
      visual: banco(2),
    },
    {
      say: "Si paga cada mes, sube otra vez; y si paga cada día, un poquito más. Pero mira las barras: cada vez crecen menos. Aunque pague cada segundo, cada instante, la barra nunca explota: choca suavemente contra un techo, el número e, dos coma siete uno ocho.",
      visual: banco(4),
      eq: "Techo: {{e ≈ 2,718}}",
    },
    {
      say: "e aparece en todo lo que crece de forma continua: poblaciones, interés continuo, enfriamiento de un café.",
      visual: { type: "curve", f: { kind: "exp", a: 1, b: 2.718 }, window: [0, 3, 0, 21] },
      eq: "f(t) = eᵗ",
    },
    {
      say: "El logaritmo en base e se llama logaritmo natural, y se escribe ele ene. Pregunta: ¿a qué exponente elevo e? Ele ene de e a la cuatro es cuatro.",
      visual: { type: "lines", lines: ["ln = logaritmo en base e", "ln(e⁴) = {{4}}"] },
      eq: "",
    },
    {
      say: "Y como cualquier logaritmo, ele ene de uno es cero, porque e elevado a cero es uno.",
      visual: { type: "lines", lines: ["e⁰ = 1", "ln 1 = {{0}}"] },
    },
    {
      say: "Recuerda el techo del interés infinito: repartir el interés en más pagos hace crecer cada vez menos, y el techo es e, aproximadamente dos coma siete uno ocho. Ele ene es el logaritmo en base e: ele ene de e a la equis es equis.",
      visual: {
        type: "list",
        title: "El Techo del Interés Infinito",
        items: ["🏦 e ≈ 2,718: interés pagado cada instante.", "🌱 Crecimiento continuo.", "🔁 ln: logaritmo en base e.", "ln(eˣ) = x · ln 1 = 0."],
      },
    },
  ],
};
