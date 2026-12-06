// Metáfora: El Molde que No se Deforma — trasladar, reflejar o rotar cambia la posición, nunca la forma ni el tamaño.
const plane = (more) => ({ type: "plane", min: -6, max: 6, ...more });

export default {
  id: "isometrias",
  title: "Mover figuras: traslación, reflexión y rotación",
  grade: "8° Básico",
  beats: [
    {
      say: "Imagina un molde rígido de galletas sobre la mesa: puedes deslizarlo, darlo vuelta o girarlo, pero jamás se estira ni se achica. Esos tres movimientos se llaman isometrías: cambian la posición, nunca la forma ni el tamaño.",
      visual: { type: "cards", items: [{ icon: "🧩", title: "El Molde que No se Deforma", text: "Trasladar, reflejar y rotar sin cambiar forma ni tamaño" }] },
    },
    {
      say: "Trasladar es deslizar el molde en línea recta. El punto tres, dos con el vector dos, uno suma cada coordenada y llega a cinco, tres.",
      visual: plane({ points: [[3, 2], [5, 3]], vector: [[3, 2], [2, 1]] }),
      eq: "(3, 2) → (5, 3)",
    },
    {
      say: "Reflejar en el eje ye es poner un espejo vertical frente al molde. El punto cuatro, uno salta al otro lado en menos cuatro, uno: cambia el signo de equis.",
      visual: plane({ mirror: "y", points: [[4, 1], [-4, 1]] }),
      eq: "(4, 1) → (−4, 1)",
    },
    {
      say: "En el espejo horizontal del eje equis, el molde se voltea hacia abajo y cambia el signo de ye. Ojo con no confundir los ejes: cinco, tres llega a cinco, menos tres.",
      visual: plane({ mirror: "x", points: [[5, 3], [5, -3]] }),
      eq: "(5, 3) → (5, −3)",
    },
    {
      say: "Rotar el molde media vuelta alrededor del origen cambia los dos signos a la vez. Dos, cinco gira hasta menos dos, menos cinco.",
      visual: plane({ points: [[2, 5], [-2, -5]] }),
      eq: "(2, 5) → (−2, −5)",
    },
    {
      say: "Recuerda el molde que no se deforma: trasladar, reflejar o rotar cambia la posición, nunca la forma ni el tamaño. Trasladar suma el vector; el espejo del eje ye cambia equis, el del eje equis cambia ye, y media vuelta cambia las dos.",
      visual: {
        type: "list",
        title: "El Molde que No se Deforma",
        items: ["➡️ Trasladar: suma el vector.", "🪞 Espejo eje y: cambia signo de x.", "🪞 Espejo eje x: cambia signo de y.", "🔄 Media vuelta: cambian los dos signos."],
      },
      eq: "",
    },
  ],
};
