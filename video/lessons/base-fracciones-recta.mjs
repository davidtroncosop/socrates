// Metáfora (3D): la recta como una cinta. El denominador dice en cuántas
// partes iguales se corta del 0 al 1; el numerador, cuántas se avanzan.
const sixths = (upTo = 6) => Array.from({ length: upTo + 1 }, (_, k) => ({ at: k / 6, text: k === 0 ? "0" : k === 6 ? "1" : `${k}/6` }));
const line = (items, x = [0, 1.15], ticks = sixths()) => ({ type: "board3d", axes: "x", x, y: [-1, 1], ticks: { x: ticks }, items });
const parts = Array.from({ length: 6 }, (_, k) => ({ id: `p${k}`, kind: "seg", from: [k / 6 + 0.008, 0.45], to: [(k + 1) / 6 - 0.008, 0.45], color: k % 2 ? "amber" : "blue", width: 0.07 }));

export default {
  id: "base-fracciones-recta",
  title: "Fracciones en la recta numérica",
  grade: "6° Básico",
  beats: [
    { say: "Vamos a ubicar cinco sextos. Primero miramos la huincha, del cero al uno.", visual: line([], [0, 1.15], [0, 1]), eq: "5/6" },
    { say: "El denominador, seis, dice en cuántas partes iguales lo cortamos: seis partes.", visual: line(parts) },
    {
      say: "El numerador, cinco, dice cuántas partes avanzamos: una, dos, tres, cuatro, cinco.",
      visual: line([...parts, { id: "w", kind: "walker", path: [0, 1, 2, 3, 4, 5].map((k) => [k / 6, 0]), trail: true }, { id: "q", kind: "point", at: [5 / 6, 0], label: "5/6", color: "red" }]),
    },
    {
      say: "Cinco sextos queda antes del uno: le falta una parte para completarlo.",
      visual: line([...parts, { id: "q", kind: "point", at: [5 / 6, 0], label: "5/6", color: "red" }, { id: "f", kind: "seg", from: [5 / 6, -0.6], to: [1, -0.6], color: "green", label: "falta 1/6", dy: -0.4 }]),
      eq: "5/6 + 1/6 = 1",
    },
    {
      say: "Más a la derecha significa más grande: cinco sextos es mayor que dos sextos.",
      visual: line([...parts, { id: "q", kind: "point", at: [5 / 6, 0], label: "5/6", color: "red" }, { id: "r", kind: "point", at: [2 / 6, 0], label: "2/6", color: "blue" }]),
      eq: "5/6 {{>}} 2/6",
    },
    {
      say: "Si el numerador es mayor que el denominador, pasamos el uno: siete sextos queda una parte después del uno.",
      visual: line([{ id: "s", kind: "point", at: [7 / 6, 0], label: "7/6", color: "purple" }], [0, 1.4], [...sixths(), { at: 7 / 6, text: "7/6" }]),
      eq: "7/6 = 1 y 1/6",
    },
    {
      say: "Recuerda: el denominador dice en cuántas partes cortar, el numerador cuántas avanzar, y más a la derecha es más grande.",
      visual: { type: "list", title: "Fracciones en la recta", items: ["✂️ Denominador: en cuántas partes iguales", "👣 Numerador: cuántas partes avanzar", "➡️ Más a la derecha, más grande"] },
      eq: "",
    },
    {
      // Cierre: la metáfora v2 y su frase gancho (auditoría v2, Catalogo_Metaforas_190).
      say: "Divide el tramo del 0 al 1 en las partes que dice el de abajo y avanza las que dice el de arriba.",
      visual: { type: "cards", items: [{ icon: "📏", title: "La Huincha entre 0 y 1", text: "Divide el tramo del 0 al 1 en las partes que dice el de abajo y avanza las que dice el de arriba." }] },
      eq: "",
    },
  ],
};
