// Metáfora (3D): un compás en el plano. La distancia es la hipotenusa de un
// triángulo de Pitágoras y la circunferencia son los puntos a igual distancia.
const A = [1, 2];
const B = [7, 10];
const board = (items) => ({ type: "board3d", x: [-1, 10], y: [-1, 12], ticks: { x: [2, 4, 6, 8], y: [2, 4, 6, 8, 10] }, items });
const pts = [{ id: "A", kind: "point", at: A, label: "(1, 2)" }, { id: "B", kind: "point", at: B, label: "(7, 10)" }];
const ab = { id: "ab", kind: "seg", from: A, to: B, color: "purple", width: 0.05 };

export default {
  id: "geometria-analitica",
  title: "Rectas y circunferencias en el plano",
  grade: "4° Medio",
  beats: [
    { say: "En el plano, la distancia entre dos puntos sale con Pitágoras. Entre uno coma dos, y siete coma diez…", visual: board([...pts, ab]), eq: "" },
    {
      say: "…se avanza seis y se sube ocho. La distancia es la hipotenusa: raíz de treinta y seis más sesenta y cuatro, diez.",
      visual: board([...pts, ab, { id: "h", kind: "seg", from: A, to: [7, 2], color: "blue", label: "6", dy: -0.45 }, { id: "v", kind: "seg", from: [7, 2], to: B, color: "green", label: "8", dx: 0.45, dy: 0 }]),
      eq: "d = √(6² + 8²) = √100 = {{10}}",
    },
    { say: "El punto medio promedia las coordenadas: uno más siete, dividido en dos, cuatro; y dos más diez, dividido en dos, seis.", visual: board([...pts, ab, { id: "M", kind: "point", at: [4, 6], label: "M (4, 6)", color: "amber" }]), eq: "M = {{(4, 6)}}" },
    {
      say: "Una circunferencia son todos los puntos a la misma distancia de un centro. Con centro cuatro coma seis y radio cinco, la trazamos como con un compás.",
      visual: board([...pts, { id: "M", kind: "point", at: [4, 6], label: "centro", color: "amber" }, { id: "cir", kind: "circle", c: [4, 6], r: 5, color: "red", width: 0.05 }, { id: "rad", kind: "seg", from: [4, 6], to: [9, 6], color: "amber", label: "r = 5", dy: 0.4 }]),
      eq: "",
    },
    { say: "Cada punto cumple Pitágoras con el centro: por eso la ecuación es x menos cuatro al cuadrado, más y menos seis al cuadrado, igual a veinticinco.", eq: "(x − 4)² + (y − 6)² = 25" },
    { say: "Y como A está a cinco del centro, A está en la circunferencia: menos tres al cuadrado más menos cuatro al cuadrado es veinticinco.", eq: "(1 − 4)² + (2 − 6)² = 9 + 16 = 25 {{✓}}" },
    {
      say: "Recuerda: la distancia es Pitágoras, el punto medio promedia, y la circunferencia es x menos a, al cuadrado, más y menos b, al cuadrado, igual a r al cuadrado.",
      visual: { type: "list", title: "Geometría analítica", items: ["📏 d = √(Δx² + Δy²)", "📍 Punto medio: promedio de coordenadas", "⭕ (x − a)² + (y − b)² = r²"] },
      eq: "",
    },
    {
      // Cierre: la metáfora v2 y su frase gancho (auditoría v2, Catalogo_Metaforas_190).
      say: "Una circunferencia son los puntos a la misma distancia del centro, y esa distancia sale de Pitágoras.",
      visual: { type: "cards", items: [{ icon: "🗺️", title: "El Compás de Pitágoras", text: "Una circunferencia son los puntos a la misma distancia del centro, y esa distancia sale de Pitágoras." }] },
      eq: "",
    },
  ],
};
