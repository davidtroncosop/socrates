// Metáfora: El Ascensor del Universo — un dígito entre 1 y 9 adelante; el exponente es el piso del ascensor.
export default {
  id: "notacion-cientifica",
  title: "Notación científica",
  grade: "1° Medio",
  beats: [
    {
      say: "Para escribir distancias de galaxias o tamaños de virus sin llenar la hoja de ceros, usamos el ascensor del universo, la notación científica: el exponente de diez es el piso, hacia arriba para lo gigante y bajo cero para lo diminuto.",
      visual: {
        type: "powerladder",
        base: "10",
        direction: "up",
        steps: [
          { expr: "10⁷ m", val: "Planeta Tierra" },
          { expr: "10⁰ m", val: "1 metro (tú)" },
          { expr: "10⁻⁷ m", val: "Un virus" },
        ],
        arrows: ["× 10⁷", "× 10⁷"],
        focus: 1,
        badgeTitle: "Piso 10ⁿ",
        badge: "a · 10ⁿ",
      },
      eq: "a · 10ⁿ   (con 1 ≤ a < 10)",
    },
    {
      say: "La regla es estricta: delante de la coma queda una sola cifra distinta de cero, entre uno y diez. Ojo con la trampa: nunca dejes cincuenta y dos por diez a la cinco ni cero coma cinco dos por diez a la siete; en cinco millones doscientos mil corremos la coma seis lugares hasta cinco coma dos por diez elevado a seis.",
      visual: {
        type: "powerladder",
        base: "10",
        direction: "up",
        steps: [
          { expr: "5,2 · 10⁶", val: "5.200.000" },
          { expr: "5,2 · 10³", val: "5.200" },
          { expr: "5,2 · 10⁰", val: "5,2" },
        ],
        arrows: ["× 10³", "× 10³"],
        focus: 0,
        badgeTitle: "6 saltos ←",
        badge: "5,2 · 10⁶",
      },
      eq: "5.200.000 = {{5,2 · 10⁶}}",
    },
    {
      say: "Con números muy chicos el exponente es negativo: en cero coma cero cero cero tres ocho, corremos la coma cuatro lugares a la derecha hasta dejar el tres adelante. Queda tres coma ocho por diez a la menos cuatro.",
      visual: {
        type: "powerladder",
        base: "10",
        direction: "down",
        steps: [
          { expr: "3,8 · 10⁰", val: "3,8" },
          { expr: "3,8 · 10⁻²", val: "0,038" },
          { expr: "3,8 · 10⁻⁴", val: "0,00038" },
        ],
        arrows: ["÷ 10²", "÷ 10²"],
        focus: 2,
        badgeTitle: "4 saltos →",
        badge: "3,8 · 10⁻⁴",
      },
      eq: "0,00038 = {{3,8 · 10⁻⁴}}",
    },
    {
      say: "Para multiplicar en notación científica, multiplica los números de adelante por un lado y suma los exponentes de diez por el otro: tres por diez a la cuatro por dos por diez a la cinco da seis por diez a la nueve.",
      visual: {
        type: "lines",
        lines: [
          "(3 · 10⁴) · (2 · 10⁵)",
          "(3 · 2) · 10^(4 + 5) = {{6 · 10⁹}}",
        ],
      },
      eq: "(3 · 10⁴) · (2 · 10⁵) = {{6 · 10⁹}}",
    },
    {
      say: "Recuerda el ascensor del universo: deja siempre un número entre uno y diez adelante, y el exponente de diez es el piso: cuenta cuántos lugares saltó la coma.",
      visual: {
        type: "list",
        title: "El Ascensor del Universo",
        items: [
          "🔟 Forma obligatoria: a · 10ⁿ con 1 ≤ a < 10.",
          "🚀 Número grande → exponente positivo; número chico (0,00…) → negativo.",
          "➕ Al multiplicar potencias de 10, suma los exponentes.",
          "⚠️ Cuidado: nunca dejes a ≥ 10 ni a < 1 (52 · 10⁵ no es notación científica).",
        ],
      },
      eq: "",
    },
  ],
};
