// Metáfora: Los Cubitos Apilados — volumen es cubitos por piso multiplicado por la cantidad de pisos.
export default {
  id: "base-volumen-cubitos",
  title: "Volumen con cubitos",
  grade: "6° Básico",
  beats: [
    {
      say: "Imagina la caja como un edificio de cubitos apilados: para medir su volumen, no los cuentes desordenados; cuenta primero cuántos cubitos forman un solo piso.",
      visual: {
        type: "geoproof",
        kind: "unit_cubes_3d",
        cols: 4,
        rows: 3,
        layers: 1,
      },
      eq: "1 piso = 4 · 3 = {{12 cubitos}}",
    },
    {
      say: "Aquí el piso mide cuatro cubitos de largo por tres de ancho: doce cubitos en la primera capa. Ahora apilamos dos pisos iguales encima hasta completar tres pisos.",
      visual: {
        type: "geoproof",
        kind: "unit_cubes_3d",
        cols: 4,
        rows: 3,
        layers: 3,
      },
      eq: "Volumen = 4 · 3 · 3 = {{36 cubitos}}",
    },
    {
      say: "Doce cubitos por piso multiplicado por tres pisos da treinta y seis cubitos en total. Ojo con la trampa: nunca cuentes solo los cubitos visibles por fuera, porque los cubitos ocultos de adentro también sostienen los pisos de arriba.",
      visual: {
        type: "lines",
        lines: [
          "Volumen = largo × ancho × alto",
          "Cubo de lado 3:  3 · 3 · 3 = {{27 cubitos}}",
        ],
      },
      eq: "V = largo · ancho · alto",
    },
    {
      say: "Y si ya te dan el total de cubitos y el tamaño del piso, divide para saber cuántos pisos tiene: una caja de treinta cubitos con piso de cinco por dos, o sea diez por piso, tiene treinta dividido en diez, tres pisos.",
      visual: {
        type: "lines",
        lines: [
          "Total = 30 cubitos  ·  piso = 5 · 2 = [[10]]",
          "Cantidad de capas = 30 ÷ 10 = {{3 capas}}",
        ],
      },
      eq: "Capas = Total ÷ cubitos del piso",
    },
    {
      say: "Recuerda los cubitos apilados: multiplica largo por ancho para tener un piso, y luego multiplica por la cantidad de pisos para el volumen total.",
      visual: {
        type: "list",
        title: "Los Cubitos Apilados",
        items: [
          "📦 Cubitos por piso = largo × ancho.",
          "🪜 Volumen total = cubitos por piso × número de pisos.",
          "➗ Si buscas las capas: divide el volumen total por el piso.",
          "⚠️ No cuentes solo los cubitos visibles: incluye los ocultos de adentro.",
        ],
      },
      eq: "",
    },
  ],
};
