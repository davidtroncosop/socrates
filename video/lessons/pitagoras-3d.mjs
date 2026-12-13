// Metáfora: Pitágoras dos veces dentro de una caja transparente (primero en el piso, luego en diagonal hacia el techo).
export default {
  id: "pitagoras-3d",
  title: "Pitágoras en tres dimensiones",
  grade: "8° Básico",
  beats: [
    {
      say: "Imagina una caja transparente con dos triángulos escondidos adentro, como una rampa apoyada sobre la diagonal del piso. ¿Cabe una varilla de veintiséis centímetros en una caja de seis por ocho por veinticuatro? Necesitamos la diagonal espacial, de una esquina del piso a la esquina opuesta del techo.",
      visual: { type: "geoproof", kind: "box3d", stage: "floor", aLabel: "8", bLabel: "6", cLabel: "24", floorLabel: "?" },
    },
    {
      say: "Primer paso: mira solo el triángulo azul del piso. Con catetos seis y ocho, Pitágoras nos da seis al cuadrado más ocho al cuadrado, cien; su raíz es diez.",
      visual: { type: "geoproof", kind: "box3d", stage: "floor", aLabel: "8", bLabel: "6", cLabel: "24", floorLabel: "10" },
      eq: "d_piso = √(6² + 8²) = {{10}}",
    },
    {
      say: "Segundo paso: ahora levantamos un triángulo rojo vertical adentro de la caja. Su base es la diagonal del piso, diez, y su altura es veinticuatro.",
      visual: { type: "geoproof", kind: "box3d", stage: "space", aLabel: "8", bLabel: "6", cLabel: "24", floorLabel: "10", diagLabel: "26" },
      eq: "D = √(10² + 24²) = √676 = {{26}}",
    },
    {
      say: "Como diez al cuadrado ya era seis al cuadrado más ocho al cuadrado, todo se resume en un atajo directo: suma los tres cuadrados y saca la raíz.",
      visual: { type: "lines", lines: ["D² = a² + b² + c²", "D = √(6² + 8² + 24²) = {{26}}"] },
      eq: "D = {{√(a² + b² + c²)}}",
    },
    {
      say: "Ojo: nunca sumes los lados directamente. Seis más ocho más veinticuatro es treinta y ocho, y eso sería recorrer los bordes, no cruzar por dentro.",
      visual: { type: "cards", items: [{ icon: "⚠️", title: "Suma de cuadrados, no de lados", text: "6 + 8 + 24 = 38 (borde) ≠ 26 (diagonal interna)" }] },
      eq: "",
    },
    {
      say: "Recuerda la caja transparente: Pitágoras primero en el piso y luego hacia el techo equivale a la raíz de la suma de los tres cuadrados.",
      visual: {
        type: "list",
        title: "La Caja con Dos Triángulos",
        items: ["🟦 Triángulo del piso: a² + b².", "🟥 Triángulo vertical: suma c².", "📦 Atajo: D = √(a² + b² + c²)."],
      },
      eq: "",
    },
  ],
};
