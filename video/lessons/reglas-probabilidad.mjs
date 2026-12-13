// Metáfora: el árbol de caminos; «O» suma ramas alternativas, «Y» multiplica pasos a lo largo de una misma rama.
export default {
  id: "reglas-probabilidad",
  title: "Reglas de la probabilidad",
  grade: "1° Medio",
  beats: [
    {
      say: "Imagina un árbol de caminos al azar. Si lanzas un dado y te sirve sacar un uno o un dos, tienes dos ramas ganadoras distintas.",
      visual: {
        type: "probspace",
        kind: "tree",
        root: "Dado",
        branches: [
          { label: "Sale 1", p1: "1/6", highlight: true },
          { label: "Sale 2", p1: "1/6", highlight: true },
          { label: "3, 4, 5 o 6", p1: "4/6", highlight: false },
        ],
        footer: "«O» abre más caminos → suma las ramas: 1/6 + 1/6 = 2/6 = 1/3",
      },
      eq: "P(1 o 2) = 1/6 + 1/6 = {{1/3}}",
    },
    {
      say: "Ahora cambia la palabra a «y»: lanzas una moneda y un dado. Para ganar con cara y un seis debes recorrer dos tramos seguidos en la misma rama.",
      visual: {
        type: "probspace",
        kind: "tree",
        root: "Inicio",
        branches: [
          { label: "Cara", p1: "1/2", p2: "1/6", end: "Cara y 6 = 1/12", highlight: true },
          { label: "Cara", p1: "1/2", p2: "5/6", end: "Cara y otro", highlight: false },
          { label: "Sello", p1: "1/2", p2: "1", end: "Ya no sirve", highlight: false },
        ],
        footer: "«Y» exige pasar dos filtros → multiplica: 1/2 · 1/6 = 1/12",
      },
      eq: "P(Cara y 6) = 1/2 · 1/6 = {{1/12}}",
    },
    {
      say: "Lo mismo con dos lanzamientos de una ruleta dividida en tres colores iguales: sacar verde dos veces seguidas es un tercio por un tercio, un noveno. Ojo con la trampa: nunca sumes cuando el problema dice «y» en eventos independientes, ni multipliques cuando dice «o» en casos excluyentes.",
      visual: {
        type: "probspace",
        kind: "tree",
        root: "Ruleta",
        branches: [
          { label: "Verde", p1: "1/3", p2: "1/3", end: "Verde y Verde = 1/9", highlight: true },
          { label: "Otro", p1: "2/3", p2: "—", end: "Descartado", highlight: false },
        ],
        footer: "Eventos independientes: P(A y B) = P(A) · P(B)",
      },
      eq: "1/3 · 1/3 = {{1/9}}",
    },
    {
      say: "Recuerda el árbol: «o» entre casos que no ocurren juntos suma ramas; «y» entre eventos independientes multiplica a lo largo de la rama.",
      visual: {
        type: "list",
        title: "El Árbol «Y» y «O»",
        items: ["➕ «O» (excluyentes): suma probabilidades.", "✖️ «Y» (independientes): multiplica probabilidades.", "🌳 Si dudas, dibuja el árbol de caminos.", "⚠️ Ojo con la trampa: nunca sumes en «Y» ni multipliques en «O»."],
      },
      eq: "",
    },
  ],
};
