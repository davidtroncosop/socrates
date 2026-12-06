// Metáfora: El Traductor de Titulares — «duplica el riesgo» puede ser 2 en un millón: pide siempre el número real.
export default {
  id: "probabilidad-sociedad",
  title: "La probabilidad en las noticias",
  grade: "2° Medio",
  beats: [
    {
      say: "Cuando abres el diario te llueven titulares llamativos: uno de cada cuatro jóvenes, riesgo del dos por ciento, o se duplica el peligro. Para no dejarte engañar, activa tu traductor de titulares.",
      visual: { type: "cards", items: [{ icon: "📰", title: "«1 de cada 4»", text: "" }, { icon: "⚠️", title: "«Riesgo de 2 %»", text: "" }] },
    },
    {
      say: "Primero traduce todo al mismo idioma: uno de cada cuatro es uno dividido en cuatro, es decir, veinticinco por ciento.",
      visual: { type: "lines", lines: ["1 de cada 4", "= 1 ÷ 4 = {{25 %}}"] },
    },
    {
      say: "Segundo, tradúcelo a personas reales: un riesgo del dos por ciento en quinientas personas equivale a unas diez personas concretas.",
      visual: { type: "lines", lines: ["2 % de 500", "= 500 · 0,02 = {{10}} personas"] },
    },
    {
      say: "Y ojo con la trampa favorita de los titulares: «duplica el riesgo» suena enorme, pero pasar de uno a dos por ciento sigue siendo solo dos de cada cien, o incluso dos en un millón si la base era minúscula.",
      visual: { type: "lines", lines: ["1 % → 2 %", "«¡El doble!»", "pero son 2 de cada 100"] },
    },
    {
      say: "Además, lo que no ocurre completa siempre el cien por ciento: si hay setenta por ciento de lluvia, hay treinta por ciento de que no llueva.",
      visual: { type: "bar", total: "100 %", parts: 10, filled: 7, partLabel: "10 %", caption: "Lluvia 70 % · No llueve 30 %" },
    },
    {
      say: "Recuerda el traductor de titulares: «duplica el riesgo» puede ser pasar de uno a dos en un millón; pide siempre el número real de personas, traduce a porcentajes y verifica que todo sume cien por ciento.",
      visual: {
        type: "list",
        title: "El Traductor de Titulares",
        items: ["🔍 «El doble» puede ser 2 en un millón: pide el número real.", "👥 Traduce porcentajes a personas concretas.", "💯 Lo que pasa y lo que no pasa suman 100 %."],
      },
    },
  ],
};
