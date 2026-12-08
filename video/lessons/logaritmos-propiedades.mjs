// Metáfora: Pisos que se Suman — multiplicar números suma sus pisos: log(a·b) = log a + log b, nunca log(a+b).
export default {
  id: "logaritmos-propiedades",
  title: "Propiedades de logaritmos y raíces",
  grade: "2° Medio",
  beats: [
    {
      say: "En el ascensor multiplicativo de base dos, cada piso multiplica por dos, así que multiplicar son pisos que se suman. Si subes dos pisos hasta el cuatro y luego tres pisos más, multiplicas cuatro por ocho y llegas al piso cinco, que es treinta y dos.",
      visual: {
        type: "powerladder",
        base: "2",
        direction: "up",
        steps: [
          { expr: "Piso 5: log₂ 32", val: "5" },
          { expr: "Piso 3: log₂ 8", val: "3" },
          { expr: "Piso 2: log₂ 4", val: "2" },
          { expr: "Piso 0: log₂ 1", val: "0" },
        ],
        arrows: ["× 4", "× 2", "× 4"],
        focus: 0,
        badgeTitle: "Suma pisos",
        badge: "2 + 3 = 5",
      },
      eq: "log₂(4 · 8) = log₂ 4 + log₂ 8 = {{5}}",
    },
    {
      say: "Por eso multiplicar números adentro del logaritmo equivale a sumar sus pisos: logaritmo de a por be es logaritmo de a más logaritmo de be. Y dividir equivale a restar pisos.",
      visual: {
        type: "powerladder",
        base: "10",
        direction: "up",
        steps: [
          { expr: "log₁₀ 1.000", val: "3" },
          { expr: "log₁₀ 100", val: "2" },
          { expr: "log₁₀ 10", val: "1" },
          { expr: "log₁₀ 1", val: "0" },
        ],
        focus: 0,
        badgeTitle: "Producto → suma",
        badge: "2 + 1 = 3",
      },
      eq: "log(a · c) = log a + log c",
    },
    {
      say: "La tercera propiedad es el salto repetido: si tienes una potencia adentro del logaritmo, el exponente baja multiplicando adelante. Por ejemplo, logaritmo en base dos de dieciséis al cubo es tres por cuatro, doce.",
      visual: {
        type: "lines",
        lines: [
          "Potencia → baja multiplicando:  log_b(aⁿ) = {{n · log_b a}}",
          "log₂(16³) = 3 · log₂ 16 = 3 · 4 = {{12}}",
        ],
      },
      eq: "log₂(16³) = 3 · 4 = {{12}}",
    },
    {
      say: "Con las raíces pasa algo igual de limpio al dividir: raíz de cincuenta dividido en raíz de dos se junta en una sola raíz de veinticinco, que vale cinco.",
      visual: {
        type: "lines",
        lines: [
          "√a ÷ √b = √(a ÷ b)",
          "√50 ÷ √2 = √(50 ÷ 2) = √25 = {{5}}",
        ],
      },
      eq: "√50 ÷ √2 = {{5}}",
    },
    {
      say: "Recuerda pisos que se suman: multiplicar números suma sus pisos en el logaritmo, dividir los resta, un exponente baja multiplicando adelante, y nunca separes el logaritmo de una suma.",
      visual: {
        type: "list",
        title: "Pisos que se Suman",
        items: [
          "➕ log(a · b) = log a + log b (multiplicar suma pisos; nunca log(a + b)).",
          "🪜 log(a ÷ b) = log a − log b (dividir resta pisos).",
          "🚀 log(aⁿ) = n · log a (el exponente baja multiplicando).",
        ],
      },
      eq: "",
    },
  ],
};
