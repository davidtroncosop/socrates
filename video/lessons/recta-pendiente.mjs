// Metáfora (3D): una escalera sobre la cuadrícula. Cada peldaño avanza un
// paso a la derecha y sube m (la pendiente); la recta une las puntas de los
// peldaños y corta el eje y en n. Recta y = 2x + 1 (distinta de los ejercicios).
const stairs = (more = {}) => ({ type: "slope3d", m: 2, n: 1, from: 1, steps: 3, x: [-1, 6], y: [-2, 11], show: ["steps"], ...more });

export default {
  id: "recta-pendiente",
  title: "Pendiente y ecuación de la recta",
  grade: "1° Medio",
  beats: [
    {
      say: "Imagina una escalera sobre la cuadrícula. Cada peldaño avanza un paso a la derecha… y sube.",
      visual: stairs(),
      eq: "",
    },
    {
      say: "En esta escalera, cada paso a la derecha sube dos. Ese número, cuánto sube por cada paso, se llama pendiente: m.",
      visual: stairs({ show: ["steps", "ball"] }),
      eq: "m = 2",
    },
    {
      say: "Si unimos las puntas de los peldaños, aparece una recta.",
      visual: stairs({ show: ["steps", "line"] }),
    },
    {
      say: "Toma dos puntos de la recta: uno coma tres, y cuatro coma nueve. De uno al otro, avanzamos tres y subimos seis.",
      visual: stairs({ show: ["steps", "line", "points", "rise", "run"], points: [[1, 3], [4, 9]], rise: "sube 6", run: "avanza 3" }),
      eq: "",
    },
    {
      say: "La pendiente es lo que sube, dividido en lo que avanza: seis dividido en tres, dos.",
      eq: "m = (9 − 3) ÷ (4 − 1) = 6 ÷ 3 = {{2}}",
    },
    {
      say: "¿Y dónde corta la recta al eje vertical? En el uno. Ese número es n.",
      visual: stairs({ show: ["line", "points", "n"], points: [[1, 3], [4, 9]] }),
      eq: "n = 1",
    },
    {
      say: "Juntos forman la ecuación de la recta: y igual a m por x, más n.",
      eq: "y = {{2}}x + {{1}}",
    },
    {
      say: "Para hallar n sin dibujar, reemplaza un punto: tres es igual a dos por uno, más n. Entonces n es uno.",
      eq: "3 = 2 · 1 + n   →   n = {{1}}",
    },
    {
      say: "Ojo con las escaleras que bajan: si al avanzar la recta baja, la pendiente es negativa.",
      visual: stairs({ m: -2, n: 9, show: ["steps", "line", "ball"] }),
      eq: "m = −2",
    },
    {
      say: "Un error típico es restar en distinto orden arriba y abajo. Usa siempre el mismo orden: el segundo punto menos el primero.",
      visual: { type: "lines", lines: ["m = (y₂ − y₁) ÷ (x₂ − x₁)", "~~(9 − 3) ÷ (1 − 4)~~", "(9 − 3) ÷ (4 − 1) = {{2}}"] },
      eq: "",
    },
    {
      say: "Recuerda: m es cuánto sube por cada paso, n es dónde corta el eje vertical, y juntos forman y igual a m x más n.",
      visual: {
        type: "list",
        title: "La recta",
        items: ["🪜 m: cuánto sube por cada paso a la derecha", "📍 n: dónde corta el eje vertical", "✏️ y = m·x + n"],
      },
    },
    {
      // Cierre: la metáfora v2 y su frase gancho (auditoría v2, Catalogo_Metaforas_190).
      say: "Pendiente es cuánto subes dividido por cuánto avanzas en cada escalón.",
      visual: { type: "cards", items: [{ icon: "📉", title: "La Escalera de la Pendiente", text: "Pendiente es cuánto subes dividido por cuánto avanzas en cada escalón." }] },
      eq: "",
    },
  ],
};
