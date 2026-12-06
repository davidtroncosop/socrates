// Metáfora: El Podio vs. el Equipo — en el podio importa el orden (permutación); en el equipo, no (combinación).
const people = (n) => ({ type: "tokens", size: 70, groups: [{ icon: "🧍", count: n, cols: n, label: `${n} personas` }] });

export default {
  id: "permutaciones",
  title: "Permutaciones y combinaciones",
  grade: "2° Medio",
  beats: [
    {
      say: "Imagina cuatro personas armando una fila para una foto, donde sí importa quién va primero y quién va después. ¿De cuántas formas distintas pueden ordenarse?",
      visual: people(4),
    },
    {
      say: "El primer lugar tiene cuatro opciones. El segundo, tres, porque uno ya se ubicó. El tercero, dos. Y el último, una.",
      visual: { type: "lines", lines: ["1° lugar: 4", "2° lugar: 3", "3° lugar: 2", "4° lugar: 1"] },
    },
    {
      say: "Se multiplican: cuatro por tres por dos por uno, veinticuatro. Se escribe cuatro factorial.",
      eq: "4! = 4 · 3 · 2 · 1 = 24",
    },
    {
      say: "En un podio de tres medallas entre cinco corredores el orden importa, porque no es lo mismo oro que bronce. Es una permutación: cinco por cuatro por tres, sesenta podios.",
      visual: { type: "lines", lines: ["🥇 5 · 🥈 4 · 🥉 3", "= {{60}}"] },
      eq: "",
    },
    {
      say: "Pero en un equipo de dos amigos entre cinco el orden no importa: Ana con Beto es el mismo equipo que Beto con Ana. Es una combinación: cinco por cuatro es veinte, y divides por dos para no repetir parejas: diez equipos.",
      visual: { type: "lines", lines: ["5 · 4 = 20 parejas con orden", "20 ÷ 2 = {{10}} sin orden"] },
    },
    {
      say: "Recuerda el podio versus el equipo: en el podio importa el orden y multiplicas bajando de a uno; en el equipo no importa el orden, así que divide por las formas de ordenar a los elegidos.",
      visual: {
        type: "list",
        title: "El Podio vs. el Equipo",
        items: ["🥇 Podio (permutación): importa el orden, multiplica bajando.", "👥 Equipo (combinación): no importa el orden, divide repetidos.", "🔢 n! = n · (n − 1) · … · 1."],
      },
    },
  ],
};
