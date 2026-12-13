// Metáfora: Asientos que se ocupan vs. fotos repetidas — cada persona que se
// sienta bloquea una silla (n · (n − 1) · …); sin cargos, reordenar a los mismos
// elegidos da la misma foto, así que se divide.
const seats = (opts) => ({ type: "bars", ymax: 6, ystep: 1, bars: opts.map((v, i) => ({ label: `${i + 1}º asiento`, values: [v] })) });

export default {
  id: "permutaciones",
  title: "Permutaciones y combinaciones",
  grade: "2° Medio",
  beats: [
    {
      say: "Una permutación es un ordenamiento donde el orden sí importa, mientras que una combinación consiste en elegir un grupo sin importar el orden. Empecemos: ¿de cuántas formas se pueden sentar cinco personas en una fila de cinco asientos?",
      visual: { type: "tokens", size: 70, groups: [{ icon: "🧍", count: 5, cols: 5, label: "5 personas" }, { op: "→" }, { icon: "🪑", count: 5, cols: 5, label: "5 asientos" }] },
    },
    {
      say: "El primer asiento tiene cinco opciones. Cuando alguien se sienta, ocupa una silla: el segundo asiento tiene cuatro opciones, el tercero tres, y así hasta el último, que tiene una sola.",
      visual: seats([5, 4, 3, 2, 1]),
      eq: "5 · 4 · 3 · 2 · 1",
    },
    {
      say: "Se multiplican: cinco por cuatro por tres por dos por uno, ciento veinte. Se escribe cinco factorial.",
      visual: seats([5, 4, 3, 2, 1]),
      eq: "5! = {{120}}",
    },
    {
      say: "En un podio de tres entre seis corredores importa el orden, pero solo hay tres lugares: seis por cinco por cuatro, ciento veinte.",
      visual: { type: "bars", ymax: 6, ystep: 1, bars: [{ label: "1º", values: [6] }, { label: "2º", values: [5] }, { label: "3º", values: [4] }] },
      eq: "6 · 5 · 4 = {{120}}",
    },
    {
      say: "Pero si eliges dos amigos de seis para un equipo sin cargos, el orden no importa: Ana y Beto es la misma foto que Beto y Ana. Ojo con la trampa: nunca dejes seis por cinco igual treinta cuando el orden no importa; cada foto aparece dos veces, así que debes dividir por dos y quedan quince.",
      visual: { type: "tokens", size: 64, groups: [{ icon: "👧", count: 1, label: "Ana" }, { icon: "👦", count: 1, label: "Beto" }, { op: "=" }, { icon: "👦", count: 1, label: "Beto" }, { icon: "👧", count: 1, label: "Ana" }] },
      eq: "6 · 5 ÷ 2 = {{15}}",
    },
    {
      say: "Recuerda: si importa el orden, cada persona ocupa un asiento y multiplicas bajando de a uno. Si no importa, divides por las formas de reordenar a los elegidos, porque son la misma foto.",
      visual: {
        type: "list",
        title: "El Podio vs. el Equipo",
        items: ["🪑 Importa el orden: n · (n − 1) · …", "❗ n! ordena a todos.", "📸 Sin orden: divide por las fotos repetidas.", "⚠️ Ojo: si el orden no importa, nunca olvides dividir por las repeticiones."],
      },
    },
  ],
};
