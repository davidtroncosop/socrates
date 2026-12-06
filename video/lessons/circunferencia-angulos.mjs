// Metáfora: El Faro y el Espectador — sobre el mismo arco, el ángulo del centro dobla al del borde.
export default {
  id: "circunferencia-angulos",
  title: "Ángulos y cuerdas en la circunferencia",
  grade: "3° Medio",
  beats: [
    {
      say: "Imagina un estadio circular con un faro justo en el centro iluminando el arco rojo de la cancha. Como el faro está cerca del arco, abre un ángulo ancho de ochenta grados: es el ángulo del centro.",
      visual: { type: "inscribed", central: 80, show: ["central"] },
    },
    {
      say: "Ahora mira el mismo arco rojo como un espectador sentado en el borde del estadio. Como estás más lejos, tu ángulo inscrito se estrecha a exactamente la mitad: cuarenta grados.",
      visual: { type: "inscribed", central: 80, show: ["central", "inscribed"] },
      eq: "80° ÷ 2 = 40°",
    },
    {
      say: "Si el arco ilumina media circunferencia, el faro del centro abre ciento ochenta grados. Entonces el espectador en el borde siempre mira justo la mitad: noventa grados, un ángulo recto.",
      visual: { type: "inscribed", central: 180, show: ["central", "inscribed"] },
      eq: "180° ÷ 2 = 90°",
    },
    {
      say: "Ojo con no invertirlo: el faro en el centro siempre mide el doble que el espectador en el borde, nunca al revés.",
      visual: { type: "cards", items: [{ icon: "⚠️", title: "Faro (centro) = doble del espectador", text: "Inscrito en el borde = mitad del centro" }] },
      eq: "",
    },
    {
      say: "Y si dos cuerdas se cruzan dentro de la circunferencia, los productos de sus trozos siempre son iguales. Tres por ocho igual cuatro por equis: veinticuatro igual cuatro equis, así que equis vale seis.",
      visual: { type: "lines", lines: ["a · b = c · d", "3 · 8 = 4 · x", "x = {{6}}"] },
    },
    {
      say: "Recuerda el faro y el espectador: mirando el mismo arco, el ángulo del centro dobla al del borde; sobre un diámetro el inscrito siempre mide noventa grados, y en dos cuerdas cruzadas los productos de sus trozos son iguales.",
      visual: {
        type: "list",
        title: "El Faro y el Espectador",
        items: ["🔦 Centro (faro) = doble del borde (espectador).", "📐 Sobre un diámetro: inscrito = 90°.", "✖️ Cuerdas cruzadas: a · b = c · d."],
      },
    },
  ],
};
