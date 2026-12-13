// Metáfora: El Imán de la Potencia — el exponente se pega solo a su base (antes
// que multiplicar o sumar, y antes que un signo menos sin paréntesis).
export default {
  id: "jerarquia-potencias",
  title: "Las potencias en la fila",
  grade: "8° Básico",
  beats: [
    {
      say: "La jerarquía de operaciones consiste en seguir el orden de PAPOMUDAS, donde las potencias —que indican cuántas veces se multiplica una base por sí misma— van segundas: justo después de los paréntesis y antes de multiplicar, dividir, sumar o restar.",
      visual: {
        type: "steps",
        title: "PAPOMUDAS",
        steps: ["Pa · ( )", "Po · x²", "MuDi · × ÷", "AS · + −"],
      },
    },
    {
      say: "Una potencia funciona como un imán pegado únicamente a su base. En cinco más cuatro al cuadrado, el cuadrado solo atrapa al cuatro y arma un cuadrado de cuatro por cuatro, dieciséis; recién después sumas el cinco y obtienes veintiuno.",
      visual: {
        type: "blocks3d",
        mode: "squares",
        side: 4,
        copies: 1,
        extractSide: true,
        labels: {
          side: "base = 4",
          areas: ["4² = 16"],
          total: "5 + 4² = 5 + 16 = 21",
        },
      },
      eq: "5 + 4² = 5 + 16 = {{21}}",
    },
    {
      say: "Si quieres que el imán atrape toda la suma, necesitas un paréntesis: cinco más cuatro entre paréntesis al cuadrado da nueve al cuadrado, ochenta y uno. Y con signo negativo igual: menos tres al cuadrado es menos nueve, mientras menos tres entre paréntesis al cuadrado es más nueve.",
      visual: {
        type: "cards",
        items: [
          { icon: "🎯", title: "(5 + 4)² = 9² = 81", text: "El paréntesis agrupa antes de elevar" },
          { icon: "⚠️", title: "−3² = −9  ≠  (−3)² = 9", text: "Sin paréntesis, el imán solo agarra al 3" },
        ],
      },
      eq: "−3² = −9   vs   (−3)² = {{+9}}",
    },
    {
      say: "Cuidado con otro error frecuente: dos al cubo no es dos por tres. En la escalera de potencias, cada piso multiplica otra vez por dos: dos, cuatro, ocho.",
      visual: {
        type: "powerladder",
        base: "2",
        direction: "up",
        steps: [
          { expr: "2³", val: "8" },
          { expr: "2²", val: "4" },
          { expr: "2¹", val: "2" },
        ],
        arrows: ["× 2", "× 2"],
        focus: 0,
        badgeTitle: "2³ ≠ 2 · 3",
        badge: "2 · 2 · 2 = 8",
      },
      eq: "2³ = {{8}} (no 6)",
    },
    {
      say: "Apliquemos todo en orden: en tres por dos al cubo, primero el imán da ocho y luego tres por ocho es veinticuatro. Y en dos por tres al cuadrado menos, siete menos dos: paréntesis cinco, potencia nueve, producto dieciocho y resta trece.",
      visual: {
        type: "lines",
        lines: ["3 · 2³ = 3 · [[8]] = {{24}}", "2 · 3² − (7 − 2) = 2 · [[9]] − [[5]] = 18 − 5 = {{13}}"],
      },
      eq: "",
    },
    {
      say: "Recuerda el imán de la potencia: actúa después de los paréntesis, agarra únicamente a su base inmediata, jamás multiplica base por exponente y va siempre antes que la multiplicación.",
      visual: {
        type: "list",
        title: "El Imán de la Potencia",
        items: [
          "🎯 La potencia solo agarra a su base (salvo con paréntesis).",
          "🪜 El exponente repite multiplicaciones: 2³ = 2 · 2 · 2 = 8.",
          "🚫 −3² = −9, porque el signo menos queda afuera del cuadrado.",
          "⚙️ Orden completo: Pa → Po → MuDi → AS.",
        ],
      },
    },
  ],
};
