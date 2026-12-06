// Metáfora: La Distancia sin Signo — |x| mide distancia al 0: nunca es negativo y su gráfico rebota en V.
export default {
  id: "valor-absoluto",
  title: "Valor absoluto y funciones por tramos",
  grade: "Electivo",
  beats: [
    {
      say: "Imagina caminar cinco pasos a la izquierda hasta menos cinco o cinco pasos a la derecha hasta cinco: ambos quedan exactamente a cinco pasos del cero. El valor absoluto es la distancia sin signo al cero.",
      visual: { type: "numberline", min: -6, max: 6, arrows: [{ from: 0, to: -5, label: "5", row: 0, color: "#d97706" }, { from: 0, to: 5, label: "5", row: 0 }] },
      eq: "|−5| = |5| = 5",
    },
    {
      say: "Como una distancia jamás es negativa, el valor absoluto siempre devuelve cero o un número positivo.",
      visual: { type: "cards", items: [{ icon: "📏", title: "La Distancia sin Signo", text: "|−7| = 7: nunca es negativo" }] },
      eq: "",
    },
    {
      say: "Ojo si hay una operación adentro: calcúlala primero y recién aplica las barras. En valor absoluto de tres menos ocho, primero tres menos ocho da menos cinco, y su distancia al cero es cinco.",
      visual: { type: "lines", lines: ["|3 − 8|", "= |−5|", "= {{5}}"] },
    },
    {
      say: "Como no puede bajar de cero, el gráfico de valor absoluto de equis menos tres rebota en forma de ve: baja hasta cero en tres y vuelve a subir.",
      visual: { type: "curve", f: { kind: "abs", c: 3 }, window: [-1, 7, -1, 5], points: [[3, 0, "(3, 0)"], [1, 2, "(1, 2)"]] },
      eq: "f(x) = |x − 3|",
    },
    {
      say: "Una función por tramos cambia de regla según el intervalo. Un estacionamiento cobra mil la primera hora y quinientos cada hora extra: tres horas cuestan mil más dos por quinientos, dos mil pesos.",
      visual: { type: "lines", lines: ["1ª hora: 1.000", "cada hora más: 500", "3 horas: 1.000 + 2 · 500 = {{2.000}}"] },
      eq: "",
    },
    {
      say: "Recuerda la distancia sin signo: valor absoluto de equis mide la distancia al cero, nunca es negativo y su gráfico rebota en ve; calcula primero lo de adentro y en funciones por tramos usa la regla de cada tramo.",
      visual: {
        type: "list",
        title: "La Distancia sin Signo",
        items: ["📏 |x| mide distancia al 0: nunca es negativo.", "⚡ Su gráfico rebota en V; calcula primero lo de adentro.", "🧩 En funciones por tramos, usa la regla del tramo correcto."],
      },
    },
  ],
};
