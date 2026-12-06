// Metáfora: Las Cerámicas de la Pieza — divide el área total por cada caja y redondea arriba: nunca falta material.
export default {
  id: "problemas-pintar",
  title: "Problemas: pintar y embaldosar",
  grade: "6° Básico",
  beats: [
    {
      say: "Imagina remodelar tu pieza: quieres pintar una pared de cuatro metros de largo por tres de alto, y cada tarro de pintura cubre cinco metros cuadrados. ¿Cuántos tarros debes comprar?",
      visual: { type: "shape", kind: "rect", base: 4, height: 3, grid: true, labels: { base: "4 m", height: "3 m" } },
    },
    {
      say: "Primero calcula el área total que vas a cubrir: cuatro por tres son doce metros cuadrados.",
      eq: "Paso 1: 4 · 3 = 12 m²",
    },
    {
      say: "Ahora divide esa área total por lo que rinde cada tarro: doce dividido en cinco da dos coma cuatro tarros.",
      visual: { type: "lines", lines: ["Paso 2: 12 ÷ 5 = 2,4"] },
      eq: "",
    },
    {
      say: "En la ferretería no venden cero coma cuatro tarros: si redondeas hacia abajo a dos tarros, cubres solo diez metros y te queda pared sin pintar. Siempre redondea hacia arriba: compras tres tarros.",
      visual: { type: "lines", lines: ["2 tarros: 10 m² ✗", "{{3 tarros}}: 15 m² ✓"] },
    },
    {
      say: "Con las cerámicas de la pieza pasa igual: un piso de cinco por cuatro mide veinte metros cuadrados; si cada caja cubre dos metros cuadrados, divides veinte en dos y necesitas diez cajas.",
      visual: { type: "lines", lines: ["5 · 4 = 20 m²", "20 ÷ 2 = {{10}} cajas"] },
    },
    {
      say: "Ojo con el error más común: para pintar o poner cerámicas siempre se usa el área de adentro, nunca el perímetro. El perímetro sirve solo para el borde, como el guardapolvo.",
      visual: { type: "cards", items: [{ icon: "⚠️", title: "Área, no perímetro", text: "Pintura y cerámicas cubren la superficie de adentro" }] },
    },
    {
      say: "Recuerda las cerámicas de la pieza: calcula primero el área total, divide por lo que cubre cada caja o tarro, y si no da exacto redondea siempre hacia arriba para que nunca falte material.",
      visual: {
        type: "list",
        title: "Las Cerámicas de la Pieza",
        items: ["🟦 Calcula primero el área total (largo · alto o ancho).", "➗ Divide el área por lo que cubre cada caja o tarro.", "⬆️ Si sobra decimal, redondea arriba: nunca falta material."],
      },
    },
  ],
};
