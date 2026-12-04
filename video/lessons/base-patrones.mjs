// Metáfora (3D): torres de cubos que crecen siguiendo una regla: sumar
// siempre lo mismo (3, 7, 11, 15) o multiplicar (1, 3, 9).
const towers = (values, color = "blue", more = {}) => ({
  type: "bars3d",
  max: more.max ?? 20,
  bars: values.map((v, i) => ({ id: `t${i}`, label: `${i + 1}°`, value: v, color: i === values.length - 1 && more.last ? more.last : color })),
});

export default {
  id: "base-patrones",
  title: "Patrones numéricos",
  grade: "6° Básico",
  beats: [
    { say: "Un patrón repite una regla. Mira estas torres: tres cubos, siete, once, quince.", visual: towers([3, 7, 11, 15]), eq: "3, 7, 11, 15, …" },
    { say: "Seamos detectives: ¿cuánto salta de una a la siguiente? Cada torre tiene cuatro cubos más.", eq: "[[+4]]  [[+4]]  [[+4]]" },
    { say: "Entonces la que sigue tiene quince más cuatro: diecinueve.", visual: towers([3, 7, 11, 15, 19], "blue", { last: "green" }), eq: "15 + 4 = {{19}}" },
    { say: "Hay patrones que multiplican. Uno, tres, nueve: cada número es el anterior por tres.", visual: towers([1, 3, 9], "amber", { max: 28 }), eq: "1, 3, 9   [[· 3]]" },
    { say: "El que sigue es nueve por tres: veintisiete. Crece mucho más rápido.", visual: towers([1, 3, 9, 27], "amber", { max: 28, last: "green" }), eq: "9 · 3 = {{27}}" },
    {
      say: "Para descubrir la regla, compara cada número con el anterior: ¿suma siempre lo mismo, o multiplica siempre por lo mismo?",
      visual: { type: "lines", lines: ["3 → 7 → 11:  [[+4]] cada vez", "1 → 3 → 9:  [[· 3]] cada vez"] },
      eq: "",
    },
    {
      say: "Recuerda: mira qué cambia de un número al siguiente, encuentra la regla, y úsala para seguir.",
      visual: { type: "list", title: "Patrones", items: ["🔍 Compara cada número con el anterior", "➕ ¿Suma lo mismo?  ✖️ ¿Multiplica lo mismo?", "➡️ Usa la regla para seguir"] },
    },
    {
      // Cierre: la metáfora v2 y su frase gancho (auditoría v2, Catalogo_Metaforas_190).
      say: "Mira cuánto salta de un número al siguiente: ese salto es la pista de la regla.",
      visual: { type: "cards", items: [{ icon: "⚙️", title: "El Detective de Saltos", text: "Mira cuánto salta de un número al siguiente: ese salto es la pista de la regla." }] },
      eq: "",
    },
  ],
};
