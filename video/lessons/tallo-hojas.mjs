// Metáfora: El Árbol de Decenas — el tronco muestra la decena y cada hoja la unidad: 2 | 3 es 23.
export default {
  id: "tallo-hojas",
  title: "Diagrama de tallo y hojas",
  grade: "6° Básico",
  beats: [
    {
      say: "Imagina ordenar las edades de un grupo —veintitrés, veinticinco, veintiocho, treinta y uno y treinta y cuatro— como un árbol de decenas: el tronco guarda las decenas y de él brotan las hojas con las unidades.",
      visual: { type: "table", headers: ["Tallo", "Hojas"], rows: [["2", "3  5  8"], ["3", "1  4"]] },
    },
    {
      say: "A la izquierda va el tronco o tallo, que muestra la decena. A la derecha va cada hoja ordenada, que muestra una unidad.",
      visual: { type: "table", headers: ["Tallo", "Hojas"], rows: [["[[2]]", "3  5  8"], ["3", "1  4"]] },
    },
    {
      say: "Para leer un dato, junta el tronco con su hoja: dos barra tres es veintitrés, dos barra cinco es veinticinco, dos barra ocho es veintiocho.",
      visual: { type: "lines", lines: ["2 | 3 → {{23}}", "2 | 5 → 25", "2 | 8 → 28"] },
    },
    {
      say: "Ojo con la trampa: la hoja sola nunca es el dato completo. El ocho que brota del tronco dos vale veintiocho, no ocho.",
      visual: { type: "cards", items: [{ icon: "⚠️", title: "La hoja sola no es el dato", text: "2 | 8 es 28, no 8" }] },
    },
    {
      say: "Para saber cuántos datos hay, cuenta las hojas del árbol: tres más dos, cinco datos. Y como ya quedaron ordenados, la mediana es el del medio: veintiocho.",
      visual: { type: "lines", lines: ["23, 25, [[28]], 31, 34", "5 datos · mediana = {{28}}"] },
    },
    {
      say: "Recuerda el árbol de decenas: el tronco muestra la decena y cada hoja la unidad, así dos barra tres es veintitrés; cuenta las hojas para el total y úsalo ordenado para la mediana.",
      visual: {
        type: "list",
        title: "El Árbol de Decenas",
        items: ["🌳 Tronco (tallo): la decena.", "🍃 Hoja: la unidad (2 | 3 es 23).", "🔢 Cada hoja es un dato y quedan ordenados."],
      },
    },
  ],
};
