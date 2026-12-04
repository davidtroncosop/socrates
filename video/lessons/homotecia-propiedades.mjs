// Metáfora v2 (Baldosas): las baldosas que se multiplican. Con k = 3 los
// lados y el perímetro se triplican, pero adentro caben 3 · 3 = 9 baldosas
// como la original: el área crece por k².
const O = [0, 1];
const small = { id: "a", kind: "tiles", x: 1, y: 2, w: 1, h: 1, color: "sky", label: "1" };
const big = { id: "b", kind: "tiles", x: 3, y: 4, w: 3, h: 3, color: "amber", label: "9 baldosas" };
const rays = [[1, 2], [2, 2], [1, 3], [2, 3]].map(([x, y], i) => ({ id: `r${i}`, kind: "seg", from: O, to: [O[0] + 3 * (x - O[0]), O[1] + 3 * (y - O[1])], color: "gray", dashed: true, width: 0.025 }));
const board = (items) => ({ type: "board3d", x: [-1, 7.5], y: [-0.5, 7.5], axes: false, items: [{ id: "o", kind: "point", at: O, label: "centro", color: "ink" }, ...items] });

export default {
  id: "homotecia-propiedades",
  title: "Propiedades de la homotecia",
  grade: "1° Medio",
  beats: [
    { say: "Una homotecia es como una linterna: desde un centro, la figura se proyecta más grande o más chica. Partimos con una baldosa.", visual: board([small, ...rays]), eq: "" },
    { say: "Con razón k igual a tres, cada punto queda al triple de distancia del centro.", visual: board([small, ...rays, big]), eq: "k = 3" },
    { say: "Los lados se triplican: de uno a tres. Y el perímetro también: de cuatro a doce.", eq: "Perímetro: 4 · 3 = {{12}}" },
    { say: "Pero mira adentro: caben tres por tres, nueve baldosas iguales a la original. El área no se triplica: se multiplica por k al cuadrado.", eq: "Área: 1 · 3² = {{9}}" },
    { say: "Los ángulos no cambian: es la misma figura, solo de otro tamaño.", eq: "Ángulos: {{iguales}}" },
    {
      say: "Si k es negativo, la imagen queda al otro lado del centro, dada vuelta. Con k igual a menos dos, queda al doble de distancia, pero del otro lado.",
      visual: { type: "board3d", x: [-1, 8], y: [-0.5, 6], axes: false, items: [
        { id: "o", kind: "point", at: [4, 3], label: "centro", color: "ink" },
        { id: "p", kind: "poly", pts: [[5, 3.5], [6, 3.5], [5, 4.5]], color: "sky", label: "" },
        { id: "q", kind: "poly", pts: [[2, 2], [0, 2], [2, 0]], color: "amber", label: "" },
        ...[[5, 3.5], [6, 3.5], [5, 4.5]].map(([x, y], i) => ({ id: `n${i}`, kind: "seg", from: [x, y], to: [4 - 2 * (x - 4), 3 - 2 * (y - 3)], color: "gray", dashed: true, width: 0.025 })),
      ] },
      eq: "k = −2",
    },
    {
      say: "Recuerda: los largos y el perímetro se multiplican por k, el área por k al cuadrado, y los ángulos no cambian.",
      visual: { type: "list", title: "Homotecia", items: ["📏 Largos y perímetro: · k", "🟧 Área: · k²", "📐 Ángulos: iguales · k negativo: al otro lado"] },
      eq: "",
    },
    {
      // Cierre: la metáfora v2 y su frase gancho (auditoría v2, Catalogo_Metaforas_190).
      say: "Si los lados crecen tres veces, adentro caben tres por tres, nueve copias: el área crece al cuadrado.",
      caption: "Si los lados crecen × 3, adentro caben 3 × 3 = 9 copias: el área crece al cuadrado.",
      visual: { type: "cards", items: [{ icon: "🟦", title: "Las Baldosas que se Multiplican", text: "Si los lados crecen × 3, adentro caben 3 × 3 = 9 copias: el área crece al cuadrado." }] },
      eq: "",
    },
  ],
};
