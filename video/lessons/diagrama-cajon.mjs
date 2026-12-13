// Metáfora: La Caja y sus Bigotes — la caja encierra la mitad central (Q1 a Q3); los bigotes van a los extremos.
export default {
  id: "diagrama-cajon",
  title: "Diagrama de cajón",
  grade: "8° Básico",
  beats: [
    {
      say: "Un diagrama de cajón es un gráfico que resume un conjunto de datos con cinco marcas clave para mostrar cómo se reparten. Imagina guardar las notas de todo un curso en una caja con dos bigotes a los costados: así ves cuatro tramos de veinticinco por ciento, desde el mínimo hasta el máximo.",
      visual: {
        type: "bar",
        parts: 4,
        filled: 2,
        partLabel: "25 %",
        total: "Mín · Q1 · Mediana (Q2) · Q3 · Máx",
        caption: "Cada tramo guarda exactamente un cuarto (25 %) de los datos",
      },
      eq: "4 tramos de {{25 %}} cada uno",
    },
    {
      say: "La caja del medio va desde cu uno hasta cu tres y encierra exactamente el cincuenta por ciento central de los datos. Los bigotes se estiran hacia afuera hasta el mínimo y el máximo. Ojo con la trampa: nunca pienses que un bigote más largo tiene más datos; cada tramo siempre guarda exactamente el veinticinco por ciento, solo que más disperso.",
      visual: {
        type: "numberline",
        min: 0,
        max: 40,
        every: 5,
        arrows: [
          { from: 4, to: 12, label: "bigote mín", color: "#64748b", row: 0 },
          { from: 12, to: 24, label: "CAJA (50 % · RIC = 12)", color: "#145ce6", row: 1 },
          { from: 24, to: 36, label: "bigote máx", color: "#64748b", row: 0 },
        ],
      },
      eq: "Bajo Q3 está el {{75 %}} de los datos",
    },
    {
      say: "Con mínimo cuatro, cu uno igual doce, mediana dieciocho, cu tres igual veinticuatro y máximo treinta y seis: el rango total es treinta y seis menos cuatro, treinta y dos, y el rango intercuartil es veinticuatro menos doce, doce.",
      visual: {
        type: "lines",
        lines: [
          "Rango total = Máx − Mín = 36 − 4 = {{32}}",
          "Rango intercuartil (RIC) = Q3 − Q1 = 24 − 12 = {{12}}",
        ],
      },
      eq: "RIC = Q3 − Q1 = {{12}}",
    },
    {
      say: "Para detectar datos atípicos por arriba, multiplica el rango intercuartil por uno coma cinco y súmalo a cu tres: aquí veinticuatro más dieciocho da cuarenta y dos. Cualquier valor sobre cuarenta y dos sería atípico.",
      visual: {
        type: "lines",
        lines: [
          "Límite superior atípicos = Q3 + 1,5 · RIC",
          "= 24 + 1,5 · 12 = 24 + 18 = {{42}}",
        ],
      },
      eq: "Límite atípicos = {{Q3 + 1,5 · RIC}}",
    },
    {
      say: "Recuerda la caja y sus bigotes: la caja encierra el cincuenta por ciento del medio, su ancho es cu tres menos cu uno, y los bigotes muestran hasta dónde llegan los extremos.",
      visual: {
        type: "list",
        title: "La Caja y sus Bigotes",
        items: [
          "📦 Caja: va de Q1 a Q3 y guarda el 50 % central (RIC = Q3 − Q1).",
          "📏 Rango total: Máximo − Mínimo.",
          "🔦 Límite atípico superior: Q3 + 1,5 · RIC.",
          "⚠️ Un tramo más largo no tiene más datos: cada tramo guarda siempre el 25 %.",
        ],
      },
      eq: "",
    },
  ],
};
