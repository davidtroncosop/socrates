// Metáfora: El Rectángulo de los Atajos — usa atajos fáciles: por 9 es por 10 menos una vez el número.
const group = { icon: "🍪", count: 3, label: "3", cols: 3 };

export default {
  id: "base-multiplicar",
  title: "Multiplicar con atajos",
  grade: "Base",
  beats: [
    {
      say: "Imagina ordenar cuatro bandejas con tres galletas cada una formando un rectángulo de doce galletas. Multiplicar es contar ese rectángulo, y con el rectángulo de los atajos no necesitas memorizar todas las tablas.",
      visual: { type: "tokens", size: 64, groups: [group, { op: "+" }, group, { op: "+" }, group, { op: "+" }, group] },
      eq: "4 · 3 = 3 + 3 + 3 + 3 = 12",
    },
    {
      say: "En vez de trabarte si olvidas una tabla, cambia el número difícil por uno fácil usando cuatro atajos sencillos.",
      visual: { type: "cards", items: [{ icon: "🧠", title: "El Rectángulo de los Atajos", text: "Con 4 atajos fáciles llegas a cualquier tabla" }] },
      eq: "",
    },
    {
      say: "Por dos es el doble. Por cuatro es el doble del doble. Seis por dos es doce, y el doble de doce es veinticuatro.",
      visual: { type: "lines", lines: ["6 · 2 = 12", "6 · 4 = doble de 12 = [[24]]"] },
    },
    {
      say: "Por cinco es la mitad de por diez. Catorce por diez es ciento cuarenta, y la mitad es setenta.",
      visual: { type: "lines", lines: ["14 · 10 = 140", "5 · 14 = mitad de 140 = [[70]]"] },
    },
    {
      say: "Por nueve es por diez menos una vez el número. Ocho por diez es ochenta, y le quitas un ocho: setenta y dos. Ojo: se quita el ocho, nunca uno.",
      visual: { type: "lines", lines: ["10 · 8 = 80", "9 · 8 = 80 − 8 = [[72]]"] },
    },
    {
      say: "Y si no recuerdas uno, combínalos. Siete por seis es siete por tres, veintiuno, y después el doble: cuarenta y dos.",
      visual: { type: "lines", lines: ["7 · 3 = 21", "7 · 6 = doble de 21 = [[42]]"] },
    },
    {
      say: "Para seis por catorce parte el rectángulo en dos: seis por diez da sesenta, seis por cuatro da veinticuatro, y al sumar queda ochenta y cuatro.",
      visual: { type: "lines", lines: ["Paso 1: 14 = 10 + 4", "Paso 2: 6 · 10 = 60 y 6 · 4 = 24", "Paso 3: 60 + 24 = {{84}}"] },
      eq: "",
    },
    {
      say: "Recuerda el rectángulo de los atajos: usa atajos fáciles en vez de memorizar; por dos el doble, por cuatro el doble del doble, por cinco la mitad de por diez, y por nueve es por diez menos una vez el número.",
      visual: {
        type: "list",
        title: "El Rectángulo de los Atajos",
        items: ["✌️ Por 2: el doble · Por 4: doble del doble.", "✋ Por 5: la mitad de por 10.", "🔟 Por 9: por 10, menos una vez el número."],
      },
    },
  ],
};
