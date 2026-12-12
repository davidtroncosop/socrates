// Metáfora: El Contador de Pisos + la Vuelta del Caracol — log_b(N) = c significa b^c = N.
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
      say: "Un logaritmo es simplemente el exponente escondido: te pregunta a qué exponente debes elevar una base para llegar a un número. Imagina un ascensor donde cada piso que subes multiplica por dos: partes en uno, subes a dos, cuatro, ocho, dieciséis y treinta y dos.",
      visual: { type: "powerladder", base: "2", direction: "up", steps: ASCENSOR_2 },
      eq: "log_b(N) = c   ⇔   bᶜ = N",
    },
    {
      say: "Para traducir cualquier logaritmo a potencia usa el truco de la vuelta del caracol: toma la base pequeña de abajo, elévala al resultado de la derecha y te tiene que dar el número de adentro. En logaritmo en base dos de treinta y dos, dos elevado a cinco da treinta y dos, así que estás en el piso cinco.",
      visual: { type: "powerladder", base: "2", direction: "up", steps: ASCENSOR_2, focus: 5, badgeTitle: "Vuelta del caracol", badge: "2⁵ = 32  ⇔  log₂ 32 = 5" },
      eq: "2⁵ = 32  ⇔  {{log₂ 32 = 5}}",
    },
    {
      say: "Potencia, raíz y logaritmo miran el mismo ascensor desde tres ángulos: la potencia busca el destino, la raíz busca la base y el logaritmo cuenta los pisos.",
      visual: {
        type: "cards",
        items: [
          { icon: "🚀", title: "2⁵ = 32", text: "Potencia: ¿a qué número llego?" },
          { icon: "🌱", title: "⁵√32 = 2", text: "Raíz: ¿qué base se multiplicó?" },
          { icon: "🔢", title: "log₂ 32 = 5", text: "Logaritmo: ¿cuántos pisos subí?" },
        ],
      },
      eq: "",
    },
    {
      say: "Cuando no se escribe la base, siempre es base diez, un ascensor de diez en diez. Como diez al cuadrado es cien, logaritmo de cien es dos.",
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
      say: "Y en cualquier base, el logaritmo de uno siempre es cero, porque cualquier base elevada a cero da uno: estás en el piso cero sin multiplicar todavía.",
      visual: { type: "powerladder", base: "2", direction: "up", steps: ASCENSOR_2.slice(0, 4), focus: 0, badgeTitle: "Piso cero", badge: "log_b(1) = 0" },
      eq: "b⁰ = 1  ⇒  {{log_b 1 = 0}}",
    },
    {
      say: "Ojo con la trampa más frecuente: el logaritmo jamás divide. Logaritmo en base dos de treinta y dos no es treinta y dos dividido en dos igual dieciséis; es cinco, el exponente al que elevas el dos.",
      visual: { type: "cards", items: [{ icon: "⚠️", title: "No es una división", text: "log₂ 32 = 5 porque 2⁵ = 32 (jamás 32 ÷ 2 = 16)" }] },
      eq: "",
    },
    {
      say: "Recuerda el ascensor y la vuelta del caracol: el logaritmo es el exponente escondido, base elevado al resultado igual al número; sin base escrita es base diez, y el logaritmo de uno siempre es cero.",
      visual: {
        type: "list",
        title: "El Contador de Pisos",
        items: [
          "🐚 Vuelta del caracol: log_b(N) = c ⇔ bᶜ = N.",
          "🔟 Sin base escrita significa base 10.",
          "0️⃣ log_b(1) = 0 siempre.",
          "⚠️ Nunca dividas el número por la base.",
        ],
      },
      eq: "",
    },
  ],
};
