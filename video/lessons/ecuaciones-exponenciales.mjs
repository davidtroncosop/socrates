// Metáfora: Igualar los Peldaños — pon ambos lados en la misma base: cuando las bases coinciden, igualas los exponentes.
export default {
  id: "ecuaciones-exponenciales",
  title: "Ecuaciones exponenciales",
  grade: "2° Medio",
  beats: [
    {
      say: "Una ecuación exponencial es aquella donde la incógnita x está arriba, en el exponente. Imagina dos escaleras de potencias: para comparar en qué peldaño está x, primero tienes que poner ambos lados en la misma escalera, es decir, con la misma base.",
      visual: {
        type: "powerladder",
        base: "3",
        direction: "up",
        steps: [
          { expr: "3¹", val: "3" },
          { expr: "3²", val: "9" },
          { expr: "3³", val: "27" },
          { expr: "3⁴", val: "81" },
          { expr: "3⁵", val: "243" },
        ],
        focus: 4,
      },
      eq: "3ˣ = 243  ⇒  3ˣ = 3⁵  ⇒  x = {{5}}",
    },
    {
      say: "Cuando las bases coinciden, los exponentes tienen que ser iguales y el problema se vuelve una ecuación lineal corriente. Mira dos elevado a x más cuatro igual a ciento veintiocho: como ciento veintiocho es dos elevado a siete, igualamos x más cuatro igual siete y obtenemos x igual tres.",
      visual: {
        type: "lines",
        lines: [
          "2^(x + 4) = 128",
          "2^(x + 4) = 2⁷  (misma base 2)",
          "x + 4 = 7  ⇒  x = {{3}}",
        ],
      },
      eq: "x + 4 = 7  ⇒  x = {{3}}",
    },
    {
      say: "A veces las dos bases parecen distintas, como cuatro elevado a x igual a ciento veintiocho. El truco es bajar ambas a su base prima común, el dos: cuatro es dos al cuadrado, así que cuatro a la x es dos elevado a dos x, igual a dos elevado a siete; dos x igual siete da tres coma cinco.",
      visual: {
        type: "machine",
        input: "4ˣ = 128",
        ops: [
          { tag: "base común 2", name: "(2²)ˣ = 2⁷", out: "2^(2x) = 2⁷" },
          { tag: "iguala arriba", name: "2x = 7", out: "x = 3,5" },
        ],
        label: "Potencia de potencia multiplica exponentes",
      },
      eq: "2x = 7  ⇒  x = {{3,5}}",
    },
    {
      say: "Ojo con la trampa más común: nunca dividas el número grande por la base como si fuera una multiplicación. En tres elevado a x igual doscientos cuarenta y tres, x no es doscientos cuarenta y tres dividido en tres, sino cuántas veces se multiplicó el tres: cinco veces.",
      visual: {
        type: "cards",
        items: [
          { icon: "🚫", title: "Trampa clásica", text: "3ˣ = 243 NO se resuelve haciendo 243 ÷ 3." },
          { icon: "✅", title: "Comprobación rápida", text: "Reemplaza x arriba y verifica la potencia." },
        ],
      },
      eq: "aᵐ = aⁿ  ⇒  m = n",
    },
    {
      say: "Recuerda igualar los peldaños: reescribe ambos lados con la misma base usando potencias conocidas, iguala los exponentes y despeja x como en una ecuación normal.",
      visual: {
        type: "list",
        title: "Igualar los Peldaños",
        items: [
          "🪜 Busca la base más chica común a ambos lados (2, 3, 5…).",
          "🔁 Aplica (aᵐ)ⁿ = aᵐⁿ si cambias una base compuesta.",
          "⚖️ Con bases iguales, baja e iguala los exponentes.",
          "✅ Reemplaza tu respuesta en el exponente para comprobar.",
        ],
      },
      eq: "",
    },
  ],
};
