// Metáfora: El Ascensor Bajo el Piso 0 — al bajar un piso divides por la base: 2⁰ = 1 y 2⁻¹ = 1/2.
const LADDER_2 = [
  { expr: "2³", val: "8" },
  { expr: "2²", val: "4" },
  { expr: "2¹", val: "2" },
  { expr: "2⁰", val: "1" },
  { expr: "2⁻¹", val: "1/2" },
  { expr: "2⁻²", val: "1/4" },
];

export default {
  id: "potencias-negativas",
  title: "Exponente cero y negativo",
  grade: "1° Medio",
  beats: [
    {
      say: "En una potencia, la base es el número que se multiplica y el exponente indica cuántas veces. Imagina un ascensor de potencias de dos: en el piso tres vale ocho, en el piso dos vale cuatro y en el piso uno vale dos. Cada vez que bajas un piso, divides por la base.",
      visual: { type: "powerladder", base: "2", direction: "down", steps: LADDER_2.slice(0, 3) },
      eq: "Bajar 1 piso = dividir por la base",
    },
    {
      say: "Si bajas al piso cero desde el piso uno: dos dividido en dos da uno. Por eso dos elevado a cero vale uno, y la regla es clara: cualquier base distinta de cero elevada a cero siempre vale uno.",
      visual: { type: "powerladder", base: "2", direction: "down", steps: LADDER_2.slice(0, 4), focus: 3, badgeTitle: "Piso 0", badge: "a⁰ = 1" },
      eq: "2 ÷ 2 = 1  ⇒  {{2⁰ = 1}}",
    },
    {
      say: "Ahora bajamos al subterráneo menos uno: uno dividido en dos es un medio. Ese es dos elevado a menos uno.",
      visual: { type: "powerladder", base: "2", direction: "down", steps: LADDER_2.slice(0, 5), focus: 4, badgeTitle: "Baja 1 piso", badge: "1 ÷ 2 = 1/2" },
      eq: "2⁻¹ = {{1/2}}",
    },
    {
      say: "Un piso más abajo, en el menos dos: un medio dividido en dos es un cuarto, que es uno partido en dos al cuadrado. El truco rápido para la prueba: el signo menos en el exponente funciona como un botón de subterráneo que baja la potencia al denominador con exponente positivo.",
      visual: { type: "powerladder", base: "2", direction: "down", steps: LADDER_2, focus: 5, badgeTitle: "Regla general", badge: "a⁻ⁿ = 1 / aⁿ" },
      eq: "2⁻² = {{1 / 2² = 1/4}}",
    },
    {
      say: "Ojo con la trampa más frecuente: el exponente negativo jamás vuelve negativo al resultado. Cinco elevado a menos dos no es menos veinticinco; baja al denominador como uno partido en cinco al cuadrado, o sea uno partido en veinticinco.",
      visual: { type: "cards", items: [{ icon: "⚠️", title: "5⁻² = 1/25, JAMÁS −25", text: "El menos del exponente manda al denominador, no cambia el signo" }] },
      eq: "5⁻² = {{1/25}}  ~~≠ −25~~",
    },
    {
      say: "Recuerda el ascensor bajo el piso cero: al bajar un piso divides por la base; en el piso cero cualquier base distinta de cero da uno, y un exponente negativo baja la potencia al denominador en fracción sin volver negativo el resultado.",
      visual: {
        type: "list",
        title: "El Ascensor Bajo el Piso 0",
        items: [
          "🛗 Bajar un piso = dividir por la base.",
          "1️⃣ Piso 0: a⁰ = 1 (si a ≠ 0).",
          "🔄 Subterráneo negativo: a⁻ⁿ = 1 / aⁿ (baja al denominador).",
          "⚠️ El exponente negativo nunca vuelve negativo el número.",
        ],
      },
      eq: "",
    },
  ],
};
