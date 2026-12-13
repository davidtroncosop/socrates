// Metáfora: los centímetros de un metro; la coma debajo de la coma, para que
// las décimas se sumen con décimas y las centésimas con centésimas.
export default {
  id: "base-decimales",
  title: "Decimales con medidas",
  grade: "Base",
  beats: [
    {
      say: "Los decimales son partes de una unidad. Imagina una huincha de medir: un metro tiene cien centímetros, y cada centímetro es una centésima de metro.",
      visual: { type: "cards", items: [{ icon: "📏", title: "1 metro = 100 cm", text: "Cada centímetro es una centésima de metro" }] },
    },
    {
      say: "Cero coma cuatro metros son cuatro tiras de diez centímetros: cuarenta centímetros.",
      visual: { type: "bar", total: "1 metro = 100 cm", parts: 10, filled: 4, partLabel: "10 cm", caption: "0,4 m = 4 tiras de 10 cm" },
      eq: "0,4 m = {{40 cm}}",
    },
    {
      say: "Uno coma treinta y cinco metros es un metro entero, cien centímetros, más treinta y cinco: ciento treinta y cinco centímetros.",
      visual: { type: "bar", total: "1 metro = 100 cm", parts: 10, filled: 10, partLabel: "10 cm", caption: "1,35 m = 100 cm + 35 cm" },
      eq: "1,35 m = {{135 cm}}",
    },
    {
      say: "El truco para sumar decimales es poner la coma debajo de la coma, alineadas como botones de una camisa, para sumar unidades con unidades, décimas con décimas y centésimas con centésimas. Uno coma seis más dos coma treinta y cinco: escribe uno coma sesenta para que no falte ninguna cifra. Ojo con la trampa: nunca alinees por la derecha ni creas que uno coma treinta y cinco es mayor que uno coma seis solo por tener más dígitos.",
      visual: { type: "table", headers: ["U", ",", "d", "c"], rows: [["1", ",", "6", "0"], ["+ 2", ",", "3", "5"], ["3", ",", "9", "5"]] },
      eq: "1,60 + 2,35 = {{3,95}}",
    },
    {
      say: "Para restar, lo mismo. Cuatro menos cero coma siete: escribe el cuatro como cuatro coma cero. Cuarenta décimas menos siete décimas son treinta y tres décimas: tres coma tres.",
      visual: { type: "table", headers: ["U", ",", "d"], rows: [["4", ",", "0"], ["− 0", ",", "7"], ["3", ",", "3"]] },
      eq: "4,0 − 0,7 = {{3,3}}",
    },
    {
      say: "Recuerda: un metro tiene cien centímetros. La coma va debajo de la coma para juntar cada lugar con su igual. Y si falta una cifra, agrega un cero.",
      visual: {
        type: "list",
        title: "La Huincha de Medir",
        items: ["📏 1 m = 100 cm: 0,4 m = 40 cm.", "🧱 Coma debajo de la coma: décimas con décimas.", "0️⃣ Si falta una cifra, agrega un cero: 4 = 4,0.", "⚠️ Trampa: nunca alinees a la derecha ni confundas 1,6 con 1,06."],
      },
    },
  ],
};
