// Metáfora: la altura corta el triángulo rectángulo en dos triángulos semejantes que revelan h² = p · q.
export default {
  id: "euclides",
  title: "Teorema de Euclides",
  grade: "1° Medio",
  beats: [
    {
      say: "Imagina una linterna iluminando desde arriba un triángulo rectángulo: al bajar la altura h desde el ángulo recto hasta la hipotenusa, cada cateto proyecta en el suelo su propia sombra, p y q. El truco de los triángulos gemelos sale de esas dos sombras.",
      visual: { type: "geoproof", kind: "euclides", stage: "whole" },
    },
    {
      say: "Si separamos los dos triángulos pequeños que se formaron, ambos tienen exactamente los mismos ángulos: son semejantes. Por eso p es a h como h es a q.",
      visual: { type: "geoproof", kind: "euclides", stage: "split" },
      eq: "p / h = h / q  ⇒  {{h² = p · q}}",
    },
    {
      say: "Por ejemplo, si los trozos miden nueve y dieciséis: nueve por dieciséis es ciento cuarenta y cuatro, y su raíz cuadrada es doce. La altura mide doce.",
      visual: { type: "geoproof", kind: "euclides", stage: "whole", pLabel: "p = 9", qLabel: "q = 16", hLabel: "h = 12" },
      eq: "h² = 9 · 16 = 144  ⇒  {{h = 12}}",
    },
    {
      say: "Ojo: los trozos se multiplican, nunca se suman, y al final no olvides sacar la raíz cuadrada.",
      visual: { type: "cards", items: [{ icon: "⚠️", title: "Multiplica y saca raíz", text: "h² = p · q (no p + q). Recuerda tomar √ al final." }] },
      eq: "",
    },
    {
      say: "La misma semejanza sirve para cada cateto: el cateto al cuadrado es su propia sombra por la hipotenusa completa. Con sombra nueve e hipotenusa veinticinco, el cateto es raíz de doscientos veinticinco: quince.",
      visual: { type: "geoproof", kind: "euclides", stage: "cateto", pLabel: "p = 9", qLabel: "q = 16", hLabel: "h" },
      eq: "a² = 9 · 25 = 225  ⇒  {{a = 15}}",
    },
    {
      say: "Recuerda los dos triángulos semejantes: altura al cuadrado es p por q, y cada cateto al cuadrado es su sombra por la hipotenusa completa.",
      visual: {
        type: "list",
        title: "Los Triángulos Gemelos",
        items: ["📐 Altura: h² = p · q.", "📏 Cateto: a² = p · c (su trozo × total).", "√ Saca raíz cuadrada al final."],
      },
      eq: "",
    },
  ],
};
