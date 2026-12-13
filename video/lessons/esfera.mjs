// Metáfora de Arquímedes: «El juego del agua y los moldes» (cilindro = esfera + 2 conos) y la etiqueta cilíndrica de 4 círculos.
export default {
  id: "esfera",
  title: "Área y volumen de la esfera",
  grade: "2° Medio",
  beats: [
    {
      say: "Imagina tres envases transparentes que miden exactamente lo mismo de ancho y de alto: un cilindro vacío, una esfera llena de agua azul y dos conos unidos llenos de jugo amarillo.",
      visual: { type: "pouring3d", scene: "archimedes", stage: "containers" },
    },
    {
      say: "Si vaciamos la esfera azul y los dos conos amarillos dentro del cilindro al mismo tiempo... encajan a la perfección hasta el borde, sin que sobre ni falte una sola gota.",
      visual: { type: "pouring3d", scene: "archimedes", stage: "pour" },
    },
    {
      say: "El cilindro tiene base pi por radio al cuadrado y altura dos radios. Al multiplicarlos, el cilindro completo mide dos pi por radio al cubo.",
      visual: { type: "pouring3d", scene: "archimedes", stage: "equation", step: "cylinder" },
      eq: "V_cilindro = π · r² · 2r = {{2πr³}}",
    },
    {
      say: "Los dos conos amarillos ocupan exactamente un tercio del cilindro. Por lo tanto, la esfera azul ocupa los dos tercios que quedan.",
      visual: { type: "pouring3d", scene: "archimedes", stage: "equation", step: "cones" },
      eq: "Esfera = {{2/3}} del cilindro",
    },
    {
      say: "Multiplica dos tercios por dos pi erre al cubo: dos por dos es cuatro. De ahí nace el volumen de la esfera: cuatro tercios de pi por radio al cubo.",
      visual: { type: "pouring3d", scene: "archimedes", stage: "equation", step: "sphere" },
      eq: "V = [[2/3]] · 2πr³ = {{4/3 · π · r³}}",
    },
    {
      say: "Por ejemplo, con radio tres: tres al cubo es veintisiete; cuatro tercios de veintisiete es treinta y seis; por tres coma catorce, ciento trece coma cero cuatro centímetros cúbicos. Ojo con la trampa: nunca pongas el diámetro en lugar del radio ni olvides usar radio al cubo en el volumen y radio al cuadrado en el área.",
      visual: { type: "pouring3d", scene: "archimedes", stage: "equation", step: "full" },
      eq: "4/3 · 3,14 · 3³ = {{113,04 cm³}}",
    },
    {
      say: "¿Y la superficie que cubre la esfera? Si envuelves la esfera con la etiqueta del mismo cilindro de alto dos radios y la desenrollas, obtienes un rectángulo de dos pi erre por dos erre: cuatro pi erre al cuadrado.",
      visual: { type: "geoproof", kind: "sphere_unroll", stage: "wrap" },
      eq: "Área = 2πr · 2r = {{4 · π · r²}}",
    },
    {
      say: "Eso equivale exactamente a cuatro círculos del mismo radio. Con radio cinco: cuatro por tres coma catorce por veinticinco da trescientos catorce centímetros cuadrados.",
      visual: { type: "geoproof", kind: "sphere_unroll", stage: "four_circles" },
      eq: "4 · 3,14 · 5² = {{314 cm²}}",
    },
    {
      say: "Recuerda la escena del cilindro: la etiqueta desenrollada te da cuatro círculos para el área, y los dos tercios de agua azul te dan cuatro tercios de pi erre al cubo para el volumen.",
      visual: {
        type: "list",
        title: "Arquímedes y el Agua",
        items: [
          "🔵 Volumen: 2/3 del cilindro (2πr³) = 4/3 · π · r³.",
          "🟡 Los 2 conos completan el 1/3 restante.",
          "🟠 Área: etiqueta del cilindro = 4 círculos = 4 · π · r².",
          "⚠️ Trampa clásica: usa el radio (nunca el diámetro), r³ en volumen y r² en área.",
        ],
      },
      eq: "",
    },
  ],
};
