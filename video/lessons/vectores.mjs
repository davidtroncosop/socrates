// Metáfora: flechas que se encadenan, punta con cola.
const plane = (more) => ({ type: "plane", min: -2, max: 8, ...more });

export default {
  id: "vectores",
  title: "Vectores",
  grade: "1° Medio",
  beats: [
    {
      say: "Un vector es una flecha. El vector uno, cuatro dice: avanza uno en equis y sube cuatro.",
      visual: plane({ vector: [[0, 0], [1, 4]], points: [[0, 0, "inicio"], [1, 4]] }),
      eq: "(1, 4)",
    },
    {
      say: "Imagina el viaje de un mapa donde encadenas dos vuelos seguidos: para sumar vectores, pon uno detrás del otro como una cadena, la cola del segundo en la punta del primero. Desde uno, cuatro, sigue el tres, menos dos.",
      visual: plane({ vectors: [[[0, 0], [1, 4]]], vector: [[1, 4], [3, -2]], points: [[0, 0, "inicio"], [1, 4], [4, 2]] }),
      eq: "(1, 4) + (3, −2)",
    },
    {
      say: "La flecha que va directo del inicio al final es la suma: cuatro, dos. Se suman las equis con las equis y las y con las y: uno más tres, cuatro; cuatro menos dos, dos.",
      visual: plane({ vectors: [[[0, 0], [1, 4]], [[1, 4], [3, -2]], [[0, 0], [4, 2], "result"]], points: [[0, 0, "inicio"], [4, 2]] }),
      eq: "(1 + 3, 4 − 2) = {{(4, 2)}}",
    },
    {
      say: "El largo de un vector se llama módulo. El vector cinco, doce forma un triángulo rectángulo: por Pitágoras, raíz de veinticinco más ciento cuarenta y cuatro, trece. Ojo con la trampa: nunca sumes cinco más doce para sacar el módulo, ni mezcles equis con ye al sumar dos vectores.",
      visual: { type: "plane", min: -1, max: 13, vector: [[0, 0], [5, 12]], walk: [5, 12], points: [[0, 0, ""], [5, 12]] },
      eq: "|(5, 12)| = √(25 + 144) = {{13}}",
    },
    {
      say: "Multiplicar un vector por dos lo estira al doble, en la misma dirección: cada componente se multiplica por dos. Dos por tres, menos dos es seis, menos cuatro.",
      visual: { type: "plane", min: -5, max: 7, vectors: [[[0, 0], [3, -2]]], vector: [[0, 0], [6, -4]], points: [[0, 0, ""], [3, -2], [6, -4]] },
      eq: "2 · (3, −2) = {{(6, −4)}}",
    },
    {
      say: "Recuerda: suma punta con cola, x con x e y con y. El módulo se calcula con Pitágoras. Y multiplicar por un número estira la flecha.",
      visual: {
        type: "list",
        title: "La Flecha del Viaje",
        items: ["➡️ Suma punta con cola: componente a componente.", "📏 Módulo: √(a² + b²).", "✖️ k · (a, b) = (ka, kb).", "⚠️ Ojo con la trampa: el módulo no es a + b (usa Pitágoras), y jamás mezcles x con y."],
      },
    },
  ],
};
