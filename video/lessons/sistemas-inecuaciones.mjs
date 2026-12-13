// Metáfora: La Zona donde Cumplen las Dos — resuelve cada inecuación y quédate solo con la intersección.
const line = (arrows, more = {}) => ({ type: "numberline", min: 0, max: 10, arrows, ...more });

export default {
  id: "sistemas-inecuaciones",
  title: "Sistemas de inecuaciones lineales",
  grade: "4° Medio",
  beats: [
    {
      say: "Un sistema de inecuaciones lineales es un conjunto de dos o más desigualdades que deben cumplirse al mismo tiempo, y resolverlo consiste en hallar la zona común donde valen todas. En la vida real casi nunca tienes una sola restricción: quieres comprar al menos dos entradas, pero sin pasarte de diez mil pesos.",
      visual: {
        type: "cards",
        items: [
          { icon: "⚖️", title: "Condición 1", text: "Un mínimo o tope inferior" },
          { icon: "🎯", title: "Condición 2", text: "Un máximo o presupuesto tope" },
        ],
      },
      eq: "",
    },
    {
      say: "Mira este sistema: equis más tres mayor o igual que cuatro, y dos equis menor que doce. El secreto es resolver cada inecuación por separado como siempre.",
      visual: { type: "lines", lines: ["1) x + 3 ≥ 4  →  x ≥ {{1}}", "2) 2x < 12  →  x < {{6}}"] },
      eq: "x ≥ 1  y  x < 6",
    },
    {
      say: "Ahora dibuja las dos condiciones sobre la misma recta numérica: la primera marca desde el uno hacia la derecha, y la segunda marca desde el seis hacia la izquierda.",
      visual: line([
        { from: 1, to: 10, label: "x ≥ 1", row: 0 },
        { from: 6, to: 0, label: "x < 6", row: 1 },
      ]),
      eq: "x ≥ 1   ∩   x < 6",
    },
    {
      say: "Imagina dos focos de colores apuntando sobre la recta: la solución del sistema es solo la zona iluminada por ambos focos a la vez, entre uno y seis. Ojo con los bordes: como tiene rayita abajo, el uno sí entra; como el seis es estricto, el seis queda fuera.",
      visual: line([{ from: 1, to: 6, label: "1 ≤ x < 6", row: 0 }], { marker: 1 }),
      eq: "Enteros: 1, 2, 3, 4, 5",
    },
    {
      say: "Y cuidado con la trampa clásica: si en alguna inecuación multiplicas o divides por un número negativo, el signo de la desigualdad se da vuelta antes de buscar la intersección.",
      visual: {
        type: "cards",
        items: [{ icon: "⚠️", title: "Negativo invierte el signo", text: "−x ≥ −5  →  x ≤ 5 (cambia el sentido al dividir por −1)" }],
      },
      eq: "",
    },
    {
      say: "Recuerda la zona donde cumplen las dos: resuelve cada inecuación por separado, da vuelta el signo si divides por un negativo, y quédate solo con el tramo donde se cruzan las dos soluciones.",
      visual: {
        type: "list",
        title: "La Zona donde Cumplen las Dos",
        items: [
          "1️⃣ Despeja cada inecuación por separado.",
          "↔️ Si multiplicas o divides por un negativo, invierte el signo.",
          "🎯 Quédate solo con la intersección y revisa los bordes.",
        ],
      },
      eq: "",
    },
  ],
};
