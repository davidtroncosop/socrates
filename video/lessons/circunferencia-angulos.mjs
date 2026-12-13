// Metáfora: Retroceder al borde del estadio divide el ángulo a la mitad — al
// alejar el vértice del centro hasta el borde, mirando el mismo arco, el ángulo
// de visión se achica exactamente a la mitad.
export default {
  id: "circunferencia-angulos",
  title: "Ángulos y cuerdas en la circunferencia",
  grade: "3° Medio",
  beats: [
    {
      say: "Imagina un estadio redondo. Desde el centro de la cancha miras un arco de la galería con un ángulo de cien grados: es un ángulo del centro.",
      visual: { type: "inscribed", central: 100, show: ["central"] },
      eq: "Ángulo del centro: 100°",
    },
    {
      say: "Ahora retrocede hasta el borde del estadio y mira el mismo arco. Estás más lejos, así que lo ves más angosto: exactamente la mitad, cincuenta grados. Es un ángulo inscrito.",
      visual: { type: "inscribed", central: 100, show: ["central", "inscribed"] },
      eq: "100° ÷ 2 = {{50°}}",
    },
    {
      say: "¿Por qué justo la mitad? Los dos radios forman un triángulo isósceles con el borde, y el ángulo exterior de ese triángulo es la suma de dos ángulos iguales: el del centro es el doble del inscrito. Ojo con la trampa: nunca dupliques el ángulo del centro para hallar el inscrito, porque el inscrito siempre es el más pequeño y ambos deben mirar el mismo arco.",
      visual: { type: "inscribed", central: 100, show: ["central", "inscribed"] },
    },
    {
      say: "Si el arco es media circunferencia, desde el centro lo ves con ciento ochenta grados. Desde el borde, la mitad: noventa. Todo ángulo inscrito en un diámetro es recto.",
      visual: { type: "inscribed", central: 180, show: ["central", "inscribed"] },
      eq: "180° ÷ 2 = {{90°}}",
    },
    {
      say: "Si dos cuerdas se cortan, los trozos cumplen una regla: los productos son iguales. Dos por doce igual tres por equis: veinticuatro igual tres equis, equis es ocho.",
      visual: { type: "table", headers: ["Cuerda", "Trozos", "Producto"], rows: [["Primera", "2 · 12", "24"], ["Segunda", "3 · x", "24"]] },
      eq: "2 · 12 = 3 · x → x = {{8}}",
    },
    {
      say: "Recuerda el estadio: desde el borde ves el mismo arco con la mitad del ángulo del centro. Sobre un diámetro, noventa grados. Y con dos cuerdas, los productos de sus trozos son iguales.",
      visual: {
        type: "list",
        title: "El Faro y el Espectador",
        items: ["🏟️ Inscrito = mitad del ángulo del centro.", "📐 Sobre un diámetro: 90°.", "✖️ Cuerdas: a · b = c · d.", "⚠️ Cuidado: el inscrito es la mitad (nunca el doble) y solo si miran el mismo arco."],
      },
    },
  ],
};
