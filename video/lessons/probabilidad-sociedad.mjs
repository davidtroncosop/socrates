// Metáfora: La Sala de 100 Personas — traduce el porcentaje a personas en una sala de 100.
// traduce a cuántas personas de una sala de 100 se ven afectadas.
const sala = (filled, label) => ({ type: "grid100", filled, label });

export default {
  id: "probabilidad-sociedad",
  title: "La probabilidad en las noticias",
  grade: "2° Medio",
  beats: [
    {
      say: "Las noticias están llenas de probabilidades: tres de cada diez jóvenes, un riesgo del tres por ciento, sesenta por ciento de lluvia. Para entenderlas, imagina una sala con cien personas.",
      visual: sala(0, "Una sala de 100 personas"),
    },
    {
      say: "Tres de cada diez es lo mismo que treinta de cada cien: en la sala, treinta personas. El treinta por ciento.",
      visual: sala(30, "3 de cada 10 = 30 de cada 100"),
      eq: "3/10 = {{30 %}}",
    },
    {
      say: "Un riesgo del tres por ciento son tres personas de la sala. En una ciudad pequeña de cuatrocientas personas, son cuatro salas: unas doce personas.",
      visual: sala(3, "3 % = 3 de cada 100"),
      eq: "3 % de 400 = {{12}}",
    },
    {
      say: "Cuidado con los titulares: «¡el riesgo se duplicó!». Si pasa del dos al cuatro por ciento, se duplicó, pero en la sala son apenas cuatro personas de cien en vez de dos.",
      visual: sala(4, "De 2 a 4 personas de 100"),
      eq: "2 % → 4 %: el doble, pero solo +2 personas",
    },
    {
      say: "Y lo que no pasa es el resto de la sala. Con sesenta por ciento de lluvia, en cuarenta de cada cien días así no llueve.",
      visual: sala(60, "Llueve en 60 de 100 · no llueve en 40"),
      eq: "100 − 60 = {{40 %}}",
    },
    {
      say: "Recuerda la sala de cien personas: traduce cada porcentaje a personas concretas, compara los aumentos con cuidado y recuerda que lo que pasa y lo que no pasa suman cien.",
      visual: {
        type: "list",
        title: "La Sala de 100 Personas",
        items: ["👥 Traduce el % a personas de una sala de 100.", "📰 «Se duplicó» puede ser de 2 a 4 personas.", "💯 Lo que pasa + lo que no pasa = 100 %."],
      },
    },
  ],
};
