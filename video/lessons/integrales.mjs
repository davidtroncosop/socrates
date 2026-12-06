// Metáfora: Las Barras bajo el Velocímetro — suma barras finísimas bajo la curva de velocidad para hallar la distancia recorrida.
export default {
  id: "integrales",
  title: "Integrales",
  grade: "Electivo",
  beats: [
    {
      say: "Imagina el gráfico de tu velocímetro durante un viaje y llénalo de barras finísimas debajo de la curva. La integral suma todas esas barras: es el área acumulada bajo la curva entre dos valores.",
      visual: { type: "curve", f: { kind: "lin", m: 0, b: 2 }, window: [0, 6, 0, 4], area: [0, 4] },
      eq: "f(x) = 2, de 0 a 4",
    },
    {
      say: "Si la función es constante, como dos entre cero y cuatro, esas barras forman un rectángulo exacto: alto dos por ancho cuatro da ocho.",
      eq: "∫₀⁴ 2 dx = 2 · 4 = 8",
    },
    {
      say: "Si la función es equis, entre cero y cuatro las barras arman un triángulo: cuatro por cuatro dividido en dos, ocho.",
      visual: { type: "curve", f: { kind: "lin", m: 1, b: 0 }, window: [0, 6, 0, 6], area: [0, 4] },
      eq: "∫₀⁴ x dx = 4 · 4 ÷ 2 = 8",
    },
    {
      say: "Ojo con el error clásico: si las barras forman un triángulo, nunca olvides dividir por dos.",
      visual: { type: "cards", items: [{ icon: "⚠️", title: "Triángulo: ÷ 2", text: "base · altura ÷ 2" }] },
      eq: "",
    },
    {
      say: "Bajo la curva del velocímetro, sumar esas barras te entrega la distancia recorrida. Un auto a sesenta kilómetros por hora durante tres horas recorre sesenta por tres: ciento ochenta kilómetros.",
      visual: { type: "curve", f: { kind: "lin", m: 0, b: 60 }, window: [0, 4, 0, 80], area: [0, 3] },
      eq: "60 · 3 = 180 km",
    },
    {
      say: "Recuerda las barras bajo el velocímetro: suma barras finísimas bajo la curva para hallar el área acumulada; rectángulo es alto por ancho, triángulo es la mitad, y bajo la velocidad obtienes la distancia recorrida.",
      visual: {
        type: "list",
        title: "Las Barras bajo el Velocímetro",
        items: ["🟦 Integral: suma de barras bajo la curva.", "▭ Constante: alto · ancho.", "◺ Recta desde 0: base · altura ÷ 2.", "🚗 Bajo la velocidad → distancia recorrida."],
      },
      eq: "",
    },
  ],
};
