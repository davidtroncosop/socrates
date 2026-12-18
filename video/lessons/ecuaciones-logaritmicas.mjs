// Metáfora: Liberar el Logaritmo — pasa de log_b(A) = c a la potencia A = bᶜ para soltar la incógnita.
export default {
  id: "ecuaciones-logaritmicas",
  title: "Ecuaciones logarítmicas",
  grade: "2° Medio",
  beats: [
    {
      say: "En una ecuación logarítmica la x está encerrada dentro de un logaritmo, como logaritmo en base dos de x más cinco igual a tres. Para liberarla usamos el puente de vuelta a potencia: la base dos empuja al exponente tres y queda x más cinco igual a dos elevado a tres.",
      visual: {
        type: "powerladder",
        base: "2",
        direction: "up",
        steps: [
          { expr: "2¹", val: "2" },
          { expr: "2²", val: "4" },
          { expr: "2³", val: "8" },
          { expr: "2⁴", val: "16" },
        ],
        focus: 2,
      },
      eq: "log₂(x + 5) = 3  ⇒  x + 5 = 2³ = {{8}}",
    },
    {
      say: "Una vez que aplicaste el puente a potencia, el logaritmo desaparece y te queda una ecuación lineal muy simple: x más cinco igual ocho. Restando cinco en ambos lados obtienes x igual tres.",
      visual: {
        type: "machine",
        input: "log₂(x + 5) = 3",
        ops: [
          { tag: "pasa a potencia", name: "2³ = 8", out: "x + 5 = 8" },
          { tag: "despeja x", name: "8 − 5", out: "x = 3" },
        ],
        label: "La base del logaritmo se vuelve base de la potencia",
      },
      eq: "x = 8 − 5 = {{3}}",
    },
    {
      say: "A veces aparecen dos logaritmos sumándose en el mismo lado, como log de x más log de cuatro igual a log de veintiocho. Antes de cancelar, recuerda la propiedad clave: la suma de logaritmos de igual base se junta en un solo logaritmo del producto, log de cuatro x igual log de veintiocho.",
      visual: {
        type: "lines",
        lines: [
          "log(x) + log(4) = log(28)",
          "log(4x) = log(28)  (suma → producto)",
          "4x = 28  ⇒  x = {{7}}",
        ],
      },
      eq: "4x = 28  ⇒  x = {{7}}",
    },
    {
      say: "Dos cuidados obligatorios al resolver ecuaciones logarítmicas: primero, nunca multipliques base por resultado, porque dos elevado a tres es ocho y no seis; segundo, revisa siempre que al reemplazar x lo de adentro del logaritmo quede positivo.",
      visual: {
        type: "cards",
        items: [
          { icon: "⚠️", title: "Base a exponente", text: "log₂(A) = 3 da A = 2³ = 8, nunca 2 · 3 = 6." },
          { icon: "✅", title: "Argumento positivo", text: "Comprueba siempre que lo de adentro del log quede > 0." },
        ],
      },
      eq: "log_b(A) = c  ⇔  A = bᶜ  (con A > 0)",
    },
    {
      say: "Recuerda liberar el logaritmo: si hay suma de logaritmos júntalos en un producto, pasa log en base b de A igual c a la potencia A igual b elevado a c, despeja x y comprueba que el argumento quede positivo.",
      visual: {
        type: "list",
        title: "Liberar el Logaritmo",
        items: [
          "🔗 Si hay log(A) + log(B), únelos primero en log(A · B).",
          "🔓 Aplica el puente a potencia: log_b(A) = c ⇒ A = bᶜ.",
          "⚖️ Despeja x de la ecuación que queda.",
          "✅ Verifica que el argumento dentro del logaritmo sea > 0.",
        ],
      },
      eq: "",
    },
  ],
};
