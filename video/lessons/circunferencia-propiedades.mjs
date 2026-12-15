// Metáfora: La Rueda y sus Simetrías — radio y tangente forman 90°; la simetría iguala arcos, cuerdas y tangentes externas.
export default {
  id: "circunferencia-propiedades",
  title: "Propiedades de la circunferencia",
  grade: "3° Medio",
  beats: [
    {
      say: "Una circunferencia es perfectamente simétrica en todas direcciones, como una rueda apoyada sobre el pavimento. Si miras el radio que llega justo al punto donde la rueda toca el suelo, ese radio siempre cae en ángulo recto, noventa grados, con la recta tangente.",
      visual: {
        type: "triangle",
        a: 8,
        b: 15,
        c: 17,
        show: ["tri"],
        labels: { a: "radio OT = 8", b: "tangente PT = 15", c: "OP = 17" },
      },
      eq: "Radio OT ⊥ Tangente PT  ⇒  ∠OTP = {{90°}}",
    },
    {
      say: "Esa esquina de noventa grados convierte cualquier radio con tangente en un triángulo rectángulo. Por ejemplo, con radio ocho centímetros y tangente quince centímetros, la distancia del centro al punto exterior sale directo con Pitágoras: raíz de sesenta y cuatro más doscientos veinticinco, diecisiete centímetros.",
      visual: {
        type: "lines",
        lines: [
          "Triángulo OTP es rectángulo en T (90°)",
          "OP = √(8² + 15²) = √(64 + 225) = √289",
          "OP = {{17 cm}}",
        ],
      },
      eq: "OP = √(8² + 15²) = {{17 cm}}",
    },
    {
      say: "De la misma simetría nacen las otras tres propiedades fundamentales: dos cuerdas paralelas siempre encierran arcos iguales entre sí; dos arcos iguales tienen cuerdas iguales; y desde un mismo punto exterior, las dos tangentes que abrazan la circunferencia miden exactamente lo mismo.",
      visual: {
        type: "table",
        width: 1120,
        headers: ["Situación en la circunferencia", "Propiedad"],
        rows: [
          ["Radio al punto de tangencia", "{{Forma 90°}} con la tangente"],
          ["Dos cuerdas paralelas", "{{Arcos laterales iguales}}"],
          ["Dos arcos congruentes", "{{Cuerdas congruentes}}"],
          ["Dos tangentes desde un punto P", "{{PA = PB}} (mismo largo)"],
        ],
      },
      eq: "Simetría de la rueda",
    },
    {
      say: "Míralo con números rápidos: si desde un punto exterior P una tangente mide nueve centímetros, la otra también mide nueve. Si dos cuerdas paralelas atrapan un arco de cuarenta y ocho grados a la izquierda, el arco de la derecha también mide cuarenta y ocho grados.",
      visual: {
        type: "cards",
        items: [
          { icon: "📏", title: "Tangentes externas", text: "PA = 9 cm  ⇒  PB = 9 cm" },
          { icon: "〰️", title: "Cuerdas paralelas", text: "Arco izquierdo = 48°  ⇒  Arco derecho = 48°" },
        ],
      },
      eq: "PA = PB = {{9 cm}}  ·  Arcos = {{48°}}",
    },
    {
      say: "Ojo con dos trampas clásicas: primero, el ángulo recto de noventa grados siempre está en el punto de tangencia, nunca en el centro ni en el punto exterior. Segundo, entre cuerdas paralelas los arcos laterales son iguales, no suplementarios, así que nunca los restes de ciento ochenta.",
      visual: {
        type: "cards",
        items: [
          { icon: "📐", title: "Trampa 1 · Dónde va el 90°", text: "El ángulo recto siempre va en T (punto de tangencia)." },
          { icon: "⚠️", title: "Trampa 2 · Paralelas", text: "Los arcos laterales son iguales, no suman 180°." },
        ],
      },
      eq: "∠OTP = 90°  ·  ∠POT + ∠OPT = 90°",
    },
    {
      say: "Recuerda la rueda y sus simetrías: el radio al punto de tangencia forma noventa grados, las dos tangentes desde un mismo punto exterior miden igual, y tanto las cuerdas paralelas como los arcos congruentes mantienen sus medidas iguales.",
      visual: {
        type: "list",
        title: "La Rueda y sus Simetrías",
        items: [
          "📐 Radio ⊥ tangente en el punto de tangencia (90°).",
          "📏 Dos tangentes desde un mismo punto exterior: PA = PB.",
          "〰️ Cuerdas paralelas encierran arcos congruentes.",
          "🔁 Arcos iguales ↔ cuerdas iguales en la misma circunferencia.",
        ],
      },
      eq: "",
    },
  ],
};
