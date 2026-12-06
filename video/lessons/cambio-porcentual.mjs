// Metáfora: La Reacción en Cadena — cada porcentaje actúa sobre lo nuevo: multiplica por el factor en cada período.
export default {
  id: "cambio-porcentual",
  title: "Cambio porcentual constante",
  grade: "2° Medio",
  beats: [
    {
      say: "Imagina una reacción en cadena donde cada cambio porcentual actúa sobre lo nuevo. Un pueblo parte con mil habitantes y crece un diez por ciento cada año.",
      visual: { type: "cards", items: [{ icon: "🏘️", title: "1.000 habitantes", text: "Crece 10 % cada año" }] },
    },
    {
      say: "El primer año crece cien: el diez por ciento de mil. Llega a mil cien habitantes.",
      visual: { type: "lines", lines: ["Año 1: 1.000 + 100 = 1.100"] },
    },
    {
      say: "El segundo año sigue la reacción en cadena: el diez por ciento se calcula sobre lo nuevo, mil cien, y suma ciento diez. Llega a mil doscientos diez, nunca a mil doscientos.",
      visual: { type: "lines", lines: ["Año 1: 1.000 + 100 = 1.100", "Año 2: 1.100 + [[110]] = {{1.210}}"] },
    },
    {
      say: "El atajo es multiplicar por el factor en cada período: crecer diez por ciento es multiplicar por uno coma uno. Dos años: por uno coma uno, dos veces.",
      eq: "1.000 · 1,1 · 1,1 = 1.210",
    },
    {
      say: "Si baja, la cadena funciona igual. Un celular que pierde veinte por ciento cada año se multiplica por cero coma ocho: diez mil, ocho mil y seis mil cuatrocientos.",
      visual: { type: "lines", lines: ["10.000 → 8.000 → {{6.400}}", "· 0,8 cada año"] },
      eq: "",
    },
    {
      say: "Recuerda la reacción en cadena: cada porcentaje actúa sobre lo nuevo, nunca sobre lo del principio; multiplica por el factor en cada período, uno coma algo al subir y cero coma algo al bajar.",
      visual: {
        type: "list",
        title: "La Reacción en Cadena",
        items: ["⛓️ Cada % actúa sobre lo nuevo.", "📈 Subir 10 %: multiplica por 1,1.", "📉 Bajar 20 %: multiplica por 0,8."],
      },
    },
  ],
};
