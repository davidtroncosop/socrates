// Metáfora (3D): un gorro de cumpleaños. Se corta por la generatriz y se
// desenrolla: el manto es un sector circular de radio g y borde 2πr; la tapa
// es un círculo. Ejemplo con radio 5 y altura 12 (distinto de los ejercicios).
const cone = (more = {}) => ({ type: "cone3d", r: 5, h: 12, open: 0, net: 0, show: [], ...more });

export default {
  id: "cono-area",
  title: "Área de la superficie del cono",
  grade: "1° Medio",
  beats: [
    {
      say: "Este gorro de cumpleaños es un cono. Abajo tiene una base redonda, un círculo, y arriba termina en punta.",
      visual: cone(),
      eq: "",
    },
    {
      say: "Su radio, r, va del centro de la base hasta el borde. Su altura, h, va de la punta hasta el centro de la base.",
      visual: cone({ show: ["r", "h"] }),
    },
    {
      say: "La generatriz, g, es la línea inclinada que baja de la punta hasta el borde. Por ahí vamos a cortar el gorro.",
      visual: cone({ show: ["r", "h", "g", "cut"] }),
    },
    {
      say: "Al cortarlo y abrirlo, el gorro queda plano. No es un triángulo: es una tajada de pizza gigante, un sector.",
      visual: cone({ open: 1, show: ["g"] }),
    },
    {
      say: "Su radio es la generatriz, g. Y su borde curvo mide lo mismo que el borde de la base: dos pi por r.",
      visual: cone({ open: 1, show: ["g", "arc"] }),
    },
    {
      say: "Se calcula como un triángulo con la base curva: dos pi r, por g, dividido en dos. Queda pi por r por g.",
      eq: "(2πr · g) ÷ 2 = {{π · r · g}}",
    },
    {
      say: "La tapa también se despliega: es un círculo, y su área es pi por r al cuadrado.",
      visual: cone({ open: 1, net: 1, show: ["g", "arc", "r"] }),
      eq: "Tapa:  π · r²",
    },
    {
      say: "El área total del cono es el manto más la tapa.",
      eq: "A = {{π·r·g}} + {{π·r²}}",
    },
    {
      say: "Un ejemplo: radio cinco y altura doce. Primero, la generatriz con Pitágoras: cinco al cuadrado más doce al cuadrado es ciento sesenta y nueve, y su raíz es trece.",
      visual: cone({ show: ["r", "h", "g"], labels: { r: "r = 5", h: "h = 12", g: "g = ?" } }),
      eq: "g = √(5² + 12²) = √169 = {{13}}",
    },
    {
      say: "Manto: tres coma catorce, por cinco, por trece, da doscientos cuatro coma uno. Tapa: tres coma catorce por veinticinco, da setenta y ocho coma cinco.",
      visual: { type: "lines", lines: ["Manto: 3,14 · 5 · 13 = 204,1", "Tapa: 3,14 · 25 = 78,5", "Total: 204,1 + 78,5 = {{282,6 cm²}}"] },
      eq: "",
    },
    {
      say: "Recuerda: la generatriz sale con Pitágoras, el manto es pi por r por g, y no olvides sumar la tapa.",
      visual: {
        type: "list",
        title: "Área del cono",
        items: ["📐 g con Pitágoras: g² = r² + h²", "🎉 Manto (el gorro abierto): π · r · g", "⭕ Tapa: π · r²  →  ¡súmala!"],
      },
    },
    {
      // Cierre: la metáfora v2 y su frase gancho (auditoría v2, Catalogo_Metaforas_190).
      say: "Desenrollado, el gorro es una tajada de pizza gigante; súmale la tapa redonda.",
      visual: { type: "cards", items: [{ icon: "🍕", title: "El Gorro de Cumpleaños", text: "Desenrollado, el gorro es una tajada de pizza gigante; súmale la tapa redonda." }] },
      eq: "",
    },
  ],
};
