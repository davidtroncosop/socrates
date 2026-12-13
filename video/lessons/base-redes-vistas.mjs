// Metáfora: Las Tres Cámaras — un cuerpo se despliega en su red y se ve distinto de frente, de lado y desde arriba.
export default {
  id: "base-redes-vistas",
  title: "Redes y vistas de cuerpos",
  grade: "6° Básico",
  beats: [
    {
      say: "Si recortas las aristas de una caja de cartón y la abres plana sobre la mesa, obtienes su red geométrica. Al doblar un cubo, sus seis cuadrados se despliegan en una cruz plana sin superponerse.",
      visual: {
        type: "geoproof",
        kind: "net_views_3d",
        stage: "net",
      },
      eq: "Red del cubo = {{6 cuadrados}}",
    },
    {
      say: "Para saber cuántas figuras tiene cualquier red, cuenta las caras del cuerpo: un prisma de base cuadrada tiene dos bases y cuatro rectángulos laterales, seis figuras; una pirámide de base cuadrada tiene una base y cuatro triángulos, cinco figuras.",
      visual: {
        type: "lines",
        lines: [
          "Prisma de base n lados → 2 bases + n rectángulos = {{n + 2 figuras}}",
          "Pirámide de base n lados → 1 base + n triángulos = {{n + 1 figuras}}",
        ],
      },
      eq: "Caras del cuerpo = piezas de su red",
    },
    {
      say: "Ahora imagina tres cámaras apuntando a una construcción de cubos: una cámara de frente, una cámara desde arriba y una cámara de lado. Cada cámara toma una foto plana distinta del mismo cuerpo.",
      visual: {
        type: "geoproof",
        kind: "net_views_3d",
        stage: "views",
      },
      eq: "3 cámaras: Frente · Arriba · De lado",
    },
    {
      say: "Fíjate en un muro de cinco cubos de largo por cuatro de alto: de frente ves todos los veinte cuadrados, pero desde arriba solo ves la fila superior de cinco cuadrados. Ojo con la trampa: en la vista desde arriba nunca cuentes los cubos ocultos debajo del techo, ni aceptes una red cuyas caras se superpongan al doblar.",
      visual: {
        type: "lines",
        lines: [
          "Muro de 5 de largo × 4 de alto:",
          "Vista de frente = 5 · 4 = {{20 cuadrados}}",
          "Vista desde arriba = solo el techo → {{5 cuadrados}}",
        ],
      },
      eq: "Desde arriba ves solo el techo",
    },
    {
      say: "Recuerda las tres cámaras: la red cuenta todas las caras planas del cuerpo, y cada vista muestra solo la silueta que ve la cámara desde frente, lado o arriba.",
      visual: {
        type: "list",
        title: "Las Tres Cámaras",
        items: [
          "📦 Red de un prisma: n + 2 figuras · Pirámide: n + 1 figuras.",
          "🔦 Vista de frente: ancho × alto visible.",
          "🎯 Vista desde arriba: solo la huella del techo.",
          "⚠️ Trampa: desde arriba no cuentes cubos ocultos debajo, y en una red las caras no se superponen.",
        ],
      },
      eq: "",
    },
  ],
};
