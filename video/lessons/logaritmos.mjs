// Metáfora: el ascensor multiplicativo; el logaritmo cuenta cuántos pisos (multiplicaciones) subiste.
const ASCENSOR_2 = [
  { expr: "Piso 0 (2⁰)", val: "1" },
  { expr: "Piso 1 (2¹)", val: "2" },
  { expr: "Piso 2 (2²)", val: "4" },
  { expr: "Piso 3 (2³)", val: "8" },
  { expr: "Piso 4 (2⁴)", val: "16" },
  { expr: "Piso 5 (2⁵)", val: "32" },
];

export default {
  id: "logaritmos",
  title: "Logaritmos",
  grade: "2° Medio",
  beats: [
    {
      say: "Imagina un ascensor donde cada piso que subes multiplica el número por dos: partes en uno, subes a dos, luego cuatro, ocho, dieciséis y treinta y dos.",
      visual: { type: "powerladder", base: "2", direction: "up", steps: ASCENSOR_2 },
    },
    {
      say: "El logaritmo en base dos te pregunta en qué piso estás. Para llegar a treinta y dos, ¿cuántos pisos multiplicaste por dos? Cinco pisos.",
      visual: { type: "powerladder", base: "2", direction: "up", steps: ASCENSOR_2, focus: 5, badgeTitle: "Contador de pisos", badge: "log₂ 32 = 5" },
      eq: "2⁵ = 32  ⇔  {{log₂ 32 = 5}}",
    },
    {
      say: "Potencia, raíz y logaritmo miran el mismo ascensor desde tres ángulos: la potencia busca el destino, la raíz busca la base y el logaritmo cuenta los pisos.",
      visual: {
        type: "cards",
        items: [
          { icon: "🚀", title: "2⁵ = 32", text: "Potencia: ¿a qué número llego?" },
          { icon: "🌱", title: "⁵√32 = 2", text: "Raíz: ¿qué base se multiplicó?" },
          { icon: "🔢", title: "log₂ 32 = 5", text: "Logaritmo: ¿cuántas veces?" },
        ],
      },
      eq: "",
    },
    {
      say: "Cuando no se escribe la base, es un ascensor de diez en diez. Como diez al cuadrado es cien, logaritmo de cien es dos.",
      visual: {
        type: "powerladder",
        base: "10",
        direction: "up",
        steps: [
          { expr: "Piso 0 (10⁰)", val: "1" },
          { expr: "Piso 1 (10¹)", val: "10" },
          { expr: "Piso 2 (10²)", val: "100" },
          { expr: "Piso 3 (10³)", val: "1.000" },
        ],
        focus: 2,
        badgeTitle: "Base 10 implícita",
        badge: "log 100 = 2",
      },
      eq: "log 100 = {{2}}",
    },
    {
      say: "Y en cualquier base, el logaritmo de uno siempre es cero, porque en el piso cero todavía no has multiplicado ninguna vez.",
      visual: { type: "powerladder", base: "2", direction: "up", steps: ASCENSOR_2.slice(0, 4), focus: 0, badgeTitle: "Piso cero", badge: "log_b(1) = 0" },
      eq: "b⁰ = 1  ⇒  {{log_b 1 = 0}}",
    },
    {
      say: "Ojo: el logaritmo nunca divide. Logaritmo en base dos de treinta y dos no es dieciséis; es cinco, las veces que multiplicas el dos.",
      visual: { type: "cards", items: [{ icon: "⚠️", title: "No es una división", text: "log₂ 32 = 5 (no 32 ÷ 2 = 16)" }] },
      eq: "",
    },
    {
      say: "Recuerda el ascensor: el logaritmo es el exponente, cuenta cuántas veces multiplicaste la base para llegar al número.",
      visual: {
        type: "list",
        title: "El Contador de Pisos",
        items: ["🪜 log_b(N) = exponente al que elevas b para llegar a N.", "🔟 Sin base escrita significa base 10.", "0️⃣ log_b(1) = 0 siempre."],
      },
      eq: "",
    },
  ],
};
