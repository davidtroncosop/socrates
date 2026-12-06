// Metáfora: La Huincha de Medir — 1 m son 100 cm: 0,5 m es media huincha; alinea siempre la coma.
export default {
  id: "base-decimales",
  title: "Decimales con medidas",
  grade: "Base",
  beats: [
    {
      say: "Imagina estirar una huincha de medir de un metro: adentro trae exactamente cien centímetros. Los decimales muestran esas partes de la huincha.",
      visual: { type: "cards", items: [{ icon: "📏", title: "La Huincha de Medir", text: "1 metro = 100 centímetros · 0,5 m es media huincha" }] },
    },
    {
      say: "Cero coma cinco metros es justo media huincha: cincuenta centímetros.",
      visual: { type: "bar", total: "1 metro = 100 cm", parts: 10, filled: 5, partLabel: "10 cm", caption: "0,5 m = media huincha" },
      eq: "0,5 m = 50 cm",
    },
    {
      say: "Uno coma veinticinco metros es una huincha entera más veinticinco centímetros: ciento veinticinco centímetros.",
      visual: { type: "table", headers: ["Metros", "Centímetros"], rows: [["1", "100"], ["0,25", "25"], ["1,25", "{{125}}"]] },
      eq: "1,25 m = 125 cm",
    },
    {
      say: "Para sumar o restar medidas con decimales hay una regla de oro: alinea siempre la coma debajo de la coma, para nunca mezclar metros con centímetros.",
      visual: { type: "cards", items: [{ icon: "📐", title: "Alinea siempre la coma", text: "Así sumas décimas con décimas y centésimas con centésimas" }] },
      eq: "",
    },
    {
      say: "Por ejemplo: dos coma cinco más uno coma veinticinco. Si falta una cifra, rellena con un cero: dos coma cincuenta más uno coma veinticinco da tres coma setenta y cinco.",
      visual: { type: "lines", lines: ["2,5 + 1,25", "= 2,5[[0]] + 1,25", "= 3,75"] },
    },
    {
      say: "Y en tres menos cero coma cuatro, escribe el entero con coma y cero: tres coma cero menos cero coma cuatro da dos coma seis.",
      visual: { type: "lines", lines: ["3 − 0,4", "= 3[[,0]] − 0,4", "= 2,6"] },
    },
    {
      say: "Así, para sumar uno coma cinco más dos coma treinta: alinea las comas, suma como siempre y baja la coma en el mismo lugar: tres coma ochenta.",
      visual: { type: "lines", lines: ["Paso 1:  1,50 + 2,30", "Paso 2: 150 + 230 = 380", "Paso 3: {{3,80}}"] },
      eq: "",
    },
    {
      say: "Recuerda la huincha de medir: un metro son cien centímetros, cero coma cinco metros es media huincha, y al sumar o restar alinea siempre la coma debajo de la coma.",
      visual: {
        type: "list",
        title: "La Huincha de Medir",
        items: ["📏 1 m = 100 cm · 0,5 m es media huincha (50 cm).", "📐 Alinea siempre la coma debajo de la coma.", "0️⃣ Si falta una cifra decimal, completa con cero."],
      },
    },
  ],
};
