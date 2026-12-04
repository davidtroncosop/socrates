// Metáfora (3D): llenar una caja con cubitos, capa por capa. Piso de 4 por 3
// y 3 capas: 36 cubitos.
const box = (h, layers) => ({ type: "solid3d", shape: "cubes", cubes: { w: 4, d: 3, h, layers } });

export default {
  id: "base-volumen-cubitos",
  title: "Volumen con cubitos",
  grade: "6° Básico",
  beats: [
    { say: "El volumen dice cuánto espacio ocupa algo. Lo medimos contando cubitos. Primero llenamos el piso de la caja.", visual: box(3, 1), eq: "" },
    { say: "El piso tiene cuatro por tres: doce cubitos.", eq: "4 · 3 = {{12}} por capa" },
    { say: "Encima ponemos otra capa igual, y otra más: tres pisos. Ojo: cuentan también los cubitos escondidos que sostienen a los de arriba.", visual: box(3, 3) },
    { say: "Doce cubitos por capa, por tres capas: treinta y seis cubitos.", eq: "12 · 3 = {{36}} cubitos" },
    { say: "Por eso, el volumen de una caja es largo, por ancho, por alto.", eq: "V = largo · ancho · alto" },
    { say: "Al revés: si son cuarenta y ocho cubitos y el piso tiene doce, divide para saber las capas. Cuatro capas.", visual: box(4, 4), eq: "48 ÷ 12 = {{4}} capas" },
    {
      say: "Recuerda: cuenta los cubitos de una capa, multiplica por las capas, y para saber las capas, divide el total por el piso.",
      visual: { type: "list", title: "Volumen", items: ["🧊 Piso: largo · ancho", "🏗️ Volumen: piso · capas", "➗ Capas: total ÷ piso"] },
      eq: "",
    },
    {
      // Cierre: la metáfora v2 y su frase gancho (auditoría v2, Catalogo_Metaforas_190).
      say: "Volumen es cubitos por piso multiplicado por la cantidad de pisos.",
      visual: { type: "cards", items: [{ icon: "🟦", title: "Los Cubitos Apilados", text: "Volumen es cubitos por piso multiplicado por la cantidad de pisos." }] },
      eq: "",
    },
  ],
};
