// Metáfora (3D): un calendario de baldosas, una fila por semana; una bolita
// salta de un día a otro. Después, una línea de tiempo con años.
const pos = (d) => [((d - 1) % 7) + 0.5, 4.5 - Math.floor((d - 1) / 7)];
const days = ["L", "M", "M", "J", "V", "S", "D"].map((t, i) => ({ id: `d${i}`, kind: "text", at: [i + 0.5, 5.5], text: t, size: 30, plain: true }));
const cal = (more = []) => ({ type: "board3d", x: [0, 7], y: [0, 6], axes: false, items: [{ id: "mes", kind: "tiles", x: 0, y: 0, w: 7, h: 5, color: "#e0f2fe", height: 0.08 }, ...days, ...more] });

export default {
  id: "base-calendario",
  title: "Calendarios y líneas de tiempo",
  grade: "6° Básico",
  beats: [
    { say: "Un calendario ordena los días en filas de siete: cada fila es una semana.", visual: cal(), eq: "1 semana = 7 días" },
    {
      say: "Del tres al diecisiete de un mes, ¿cuántos días pasan? Resta: diecisiete menos tres, catorce días.",
      visual: cal([
        { id: "a", kind: "point", at: pos(3), label: "3", color: "blue" },
        { id: "b", kind: "point", at: pos(17), label: "17", color: "red" },
        { id: "w", kind: "walker", path: [pos(3), pos(10), pos(17)], trail: true },
      ]),
      eq: "17 − 3 = {{14}} días",
    },
    { say: "Catorce días son justo dos semanas: bajaste dos filas, en la misma columna.", eq: "14 = 2 · 7" },
    { say: "Para pasar de semanas a días, multiplica por siete: tres semanas son veintiún días.", eq: "3 · 7 = {{21}} días" },
    {
      say: "Una línea de tiempo es una cinta: se cuentan los saltos entre fechas, no las rayitas. De mil novecientos noventa a dos mil quince pasan veinticinco años.",
      visual: { type: "board3d", axes: "x", x: [1985, 2020], y: [-1, 1], ticks: { x: [1990, 2000, 2010, 2020] }, items: [
        { id: "y1", kind: "point", at: [1990, 0], label: "1990", color: "blue" },
        { id: "y2", kind: "point", at: [2015, 0], label: "2015", color: "red" },
        { id: "span", kind: "seg", from: [1990, 0.8], to: [2015, 0.8], color: "green", arrow: true, label: "25 años" },
      ] },
      eq: "2015 − 1990 = {{25}}",
    },
    {
      say: "Recuerda: para saber cuánto tiempo pasó, resta la fecha menor a la mayor. Y una semana tiene siete días.",
      visual: { type: "list", title: "Calendarios", items: ["📅 Cada fila es una semana: 7 días", "➖ Tiempo que pasa: mayor − menor", "✖️ Semanas a días: por 7"] },
      eq: "",
    },
    {
      // Cierre: la metáfora v2 y su frase gancho (auditoría v2, Catalogo_Metaforas_190).
      say: "Marca las fechas en una cinta y cuenta los saltos entre ellas, no las rayitas.",
      visual: { type: "cards", items: [{ icon: "📏", title: "La Cinta del Tiempo", text: "Marca las fechas en una cinta y cuenta los saltos entre ellas, no las rayitas." }] },
      eq: "",
    },
  ],
};
