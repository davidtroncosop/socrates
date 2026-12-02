// Metáfora: una escalera de potencias donde cada peldaño hacia abajo divide por la base.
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
      say: "Mira esta escalera de potencias de dos: dos al cubo es ocho, dos al cuadrado es cuatro, dos a la uno es dos. Cada vez que bajas un peldaño, divides por dos.",
      visual: { type: "powerladder", base: "2", direction: "down", steps: LADDER_2.slice(0, 3) },
    },
    {
      say: "Si bajas un peldaño más desde dos a la uno: dos dividido en dos es uno. Por eso dos elevado a cero vale uno, y cualquier base distinta de cero elevada a cero da uno.",
      visual: { type: "powerladder", base: "2", direction: "down", steps: LADDER_2.slice(0, 4), focus: 3, badgeTitle: "Exponente 0", badge: "a⁰ = 1" },
      eq: "2 ÷ 2 = 1  ⇒  {{2⁰ = 1}}",
    },
    {
      say: "Seguimos bajando: uno dividido en dos es un medio. Ese es dos elevado a menos uno.",
      visual: { type: "powerladder", base: "2", direction: "down", steps: LADDER_2.slice(0, 5), focus: 4, badgeTitle: "Baja 1 más", badge: "1 ÷ 2 = 1/2" },
      eq: "2⁻¹ = {{1/2}}",
    },
    {
      say: "Un peldaño más abajo: un medio dividido en dos es un cuarto, que es uno partido en dos al cuadrado. El exponente negativo da vuelta la potencia.",
      visual: { type: "powerladder", base: "2", direction: "down", steps: LADDER_2, focus: 5, badgeTitle: "Regla general", badge: "a⁻ⁿ = 1 / aⁿ" },
      eq: "2⁻² = {{1 / 2² = 1/4}}",
    },
    {
      say: "Ojo con el error más frecuente: el exponente negativo nunca vuelve negativo al resultado. Cinco elevado a menos dos no es menos veinticinco; es uno partido en veinticinco.",
      visual: { type: "cards", items: [{ icon: "⚠️", title: "5⁻² = 1/25, NO −25", text: "El signo menos en el exponente invierte la base en fracción" }] },
      eq: "5⁻² = {{1/25}}  ~~≠ −25~~",
    },
    {
      say: "Recuerda la escalera: bajar un peldaño divide por la base. Elevado a cero da uno, y un exponente negativo forma la fracción uno partido en la potencia.",
      visual: {
        type: "list",
        title: "Exponente cero y negativo",
        items: ["🪜 Cada peldaño abajo divide por la base.", "1️⃣ a⁰ = 1 (si a ≠ 0).", "🔄 a⁻ⁿ = 1 / aⁿ (nunca cambia el signo del número)."],
      },
      eq: "",
    },
  ],
};
