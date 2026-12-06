// Metáfora: La Mezcla de Pintura — si duplicas un color, duplica el otro: las razones se multiplican, nunca suman.
const grupos = (k) => [
  { icon: "🔴", count: 2 * k, cols: 2 * k, label: `${2 * k} rojas` },
  { icon: "🔵", count: 3 * k, cols: 3 * k, label: `${3 * k} azules` },
];

export default {
  id: "razones",
  title: "Razones",
  grade: "6° Básico",
  beats: [
    {
      say: "Imagina preparar un tono morado en una mezcla de pintura: por cada dos medidas rojas pones tres medidas azules. Esa relación se escribe dos es a tres.",
      visual: { type: "tokens", size: 60, groups: grupos(1) },
      eq: "2 : 3",
    },
    {
      say: "Si quieres el doble de pintura del mismo tono, duplicas ambos colores: cuatro medidas rojas y seis azules. El tono no cambia porque multiplicaste los dos por dos.",
      visual: { type: "tokens", size: 60, groups: grupos(2) },
      eq: "4 : 6",
    },
    {
      say: "Con tres tandas iguales tienes seis rojas y nueve azules. Para mantener la mezcla exacta, siempre multiplicas ambos lados por el mismo número.",
      visual: { type: "tokens", size: 52, groups: grupos(3) },
      eq: "6 : 9",
    },
    {
      say: "Ojo con la trampa clásica: las razones nunca se suman. Si le sumas dos al rojo y dos al azul, arruinas el color de la mezcla; siempre busca por cuánto se multiplicó.",
      visual: { type: "cards", items: [{ icon: "⚠️", title: "Se multiplica, nunca se suma", text: "Cuenta cuántas tandas de la mezcla se repiten" }] },
      eq: "",
    },
    {
      say: "En una receta con tres tazas de harina por cada una de leche, si usas doce tazas de harina, la mezcla se repitió cuatro veces. Entonces van cuatro tazas de leche.",
      visual: { type: "lines", lines: ["3 : 1", "12 = 3 · [[4]]", "Leche: 1 · 4 = {{4}}"] },
    },
    {
      say: "Probemos con dos rojas por cada tres azules si pones ocho rojas: ocho es dos por cuatro, así que multiplicas tres por cuatro y obtienes doce azules.",
      visual: { type: "lines", lines: ["Paso 1: 8 = 2 · 4", "Paso 2: 3 · 4 = {{12}} azules"] },
      eq: "",
    },
    {
      say: "Recuerda la mezcla de pintura: si duplicas o multiplicas un color, multiplica el otro por el mismo número; las razones siempre se multiplican, nunca se suman.",
      visual: {
        type: "list",
        title: "La Mezcla de Pintura",
        items: ["🎨 Por cada 2 rojas, 3 azules (2 : 3) mantiene el mismo tono.", "✖️ Multiplica ambos lados por el mismo número.", "🚫 Nunca sumes la misma cantidad a los dos lados."],
      },
    },
  ],
};
