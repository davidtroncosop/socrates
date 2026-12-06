// Metáfora: Signo Primero, Trozos Después — decide el signo primero y luego multiplica arriba por arriba y abajo por abajo.
export default {
  id: "racionales-mult",
  title: "Multiplicar y dividir números racionales",
  grade: "8° Básico",
  beats: [
    {
      say: "Cuando multiplicas fracciones o decimales con signo, usa la regla signo primero, trozos después: decide el signo al inicio para no perderlo, y después calcula los trozos como siempre.",
      visual: { type: "cards", items: [{ icon: "🧩", title: "Signo primero, trozos después", text: "Signos iguales → + · Fracciones: arriba por arriba, abajo por abajo" }] },
    },
    {
      say: "Calculemos menos un medio por tres cuartos. Primero el signo: menos por más son signos distintos, así que el resultado será negativo.",
      visual: { type: "lines", lines: ["−1/2 · 3/4", "signos distintos → negativo (−)", "1 · 3 = 3 y 2 · 4 = 8"] },
    },
    {
      say: "Ahora los trozos: arriba uno por tres da tres, abajo dos por cuatro da ocho. Juntando signo y fracción queda menos tres octavos. Ojo: nunca te saltes el signo al final.",
      visual: { type: "lines", lines: ["−1/2 · 3/4", "signos distintos", "= {{−3/8}}"] },
    },
    {
      say: "Con decimales es igual: en menos cero coma cinco por menos cuatro, dos signos menos dan positivo, y la mitad de cuatro es dos. Resultado: más dos.",
      visual: { type: "lines", lines: ["−0,5 · (−4)", "la mitad de 4 = 2", "= {{+2}}"] },
    },
    {
      say: "Imagina que la temperatura baja dos coma cinco grados cada hora: en cuatro horas cambia menos dos coma cinco por cuatro, o sea menos diez grados.",
      visual: { type: "numberline", min: -10, max: 0, every: 2, marker: -10, from: 0 },
      eq: "−2,5 · 4 = −10",
    },
    {
      say: "Recuerda signo primero, trozos después: decide primero si el resultado es positivo o negativo, y luego multiplica arriba por arriba y abajo por abajo.",
      visual: {
        type: "list",
        title: "Signo Primero, Trozos Después",
        items: ["➕ Signo primero: iguales da positivo, distintos da negativo.", "🍕 Trozos después: arriba por arriba y abajo por abajo.", "➗ Para dividir fracciones, invierte la segunda y aplica igual."],
      },
      eq: "",
    },
  ],
};
